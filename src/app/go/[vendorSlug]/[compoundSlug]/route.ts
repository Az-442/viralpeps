import { NextRequest, NextResponse } from "next/server";
import compoundsData from "@/data/compounds.json";
import vendorsData from "@/data/vendors.json";
import { logClick } from "@/lib/click-logger";
import { detectBot, visitorId } from "@/lib/click-guard";
import { clientIp } from "@/lib/client-ip";
import { allowClickDurable } from "@/lib/click-rate-limit";
import { isBlocklisted } from "@/lib/bot-trap";
import { checkNavigation } from "@/lib/click-nav-gate";
import { isVendorDead, bestAlternativeForCompound } from "@/lib/vendor-alternative";
import { resolveDeadProductClick } from "@/lib/dead-vendor-redirect";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ vendorSlug: string; compoundSlug: string }> }
) {
  const { vendorSlug, compoundSlug } = await params;

  // 1. Find vendor by slug
  const vendor = (vendorsData as any[]).find((v) => v.slug === vendorSlug);
  if (!vendor) {
    return NextResponse.json({ error: "Vendor not found" }, { status: 404 });
  }

  // 2. Find compound by slug — try master (no compareSlug) first, then any variant
  let compound = (compoundsData as any[]).find(
    (c) => c.slug === compoundSlug && !c.compareSlug
  );
  if (!compound) {
    compound = (compoundsData as any[]).find((c) => c.slug === compoundSlug);
  }
  if (!compound) {
    return NextResponse.json({ error: "Compound not found" }, { status: 404 });
  }

  // 3. Follow redirect if compound has one (e.g. epithalon → epitalon)
  if (compound.redirect) {
    const resolved = (compoundsData as any[]).find(
      (c) => c.slug === compound.redirect && !c.compareSlug
    );
    if (resolved) compound = resolved;
  }

  // 4. Find source entry matching this vendor name
  const sources: any[] = compound.sources || [];
  const match = sources.find((s) => s.vendor === vendor.name);

  if (!match?.url) {
    return NextResponse.json(
      { error: "No product URL found for this vendor and compound combination" },
      { status: 404 }
    );
  }

  // 5. Log the outbound product click BEFORE redirecting — but only for real
  //    humans. Prefetches, bots and rate-limited clicks are redirected as
  //    normal, just not counted. The logger never throws; a failure only means
  //    the click isn't counted.
  let clickId: number | null = null;
  try {
    const nav = checkNavigation(request.headers);
    // An explicit prefetch/prerender is GIVT: never counted, still redirected.
    if (nav.allow) {
      const bot = detectBot(request.headers);
      const vid = visitorId(request.headers);
      const ip = clientIp(request.headers);
      // Debounce per (visitor, vendor+compound): repeat clicks on the same
      // product collapse to one, and durable per-IP/global ceilings stop
      // scrapers across every serverless instance.
      const verdict = bot.isBot
        ? { allow: false }
        : await allowClickDurable({ visitor: vid, ip, vendorSlug, compoundSlug: compound.slug });
      // A honeypot hit is a positive bot identification — permanent, header-proof.
      const banned = await isBlocklisted(vid, ip);

      const trafficClass: "human" | "givt" | "sivt" = bot.isBot || banned
        ? "givt" // declared bot / honeypot / header-identified crawler
        : !verdict.allow
          ? "sivt" // rate-tripped burst — segregated, never deleted
          : "human";

      // Always write the row; traffic_class marks it as excluded from every count.
      clickId = await logClick({
        type: "product",
        vendorSlug,
        vendorName: vendor.name,
        compoundSlug: compound.slug,
        destUrl: match.url,
        refPage: request.headers.get("referer") || undefined,
        visitorId: vid,
        ip,
        trafficClass,
        isBot: trafficClass !== "human",
      });
    }
  } catch {
    /* never block the redirect on a logging failure */
  }

  // Re-route: if this supplier's site is down, send the visitor straight to a
  // live supplier that stocks the same compound. BoltPens takes Retatrutide,
  // Tirzepatide and Semaglutide; everything else is split between VialVerse and
  // AuraVia Research (70%) and the rest of the live directory (30%).
  if (isVendorDead(vendorSlug)) {
    const seed = visitorId(request.headers) || clientIp(request.headers) || "anon";
    const routed = resolveDeadProductClick(compoundSlug, vendor.name, seed);
    if (routed) {
      const res = NextResponse.redirect(routed.url, 302);
      res.headers.set("X-Robots-Tag", "noindex, nofollow");
      res.headers.set("Cache-Control", "no-store, max-age=0, must-revalidate");
      return res;
    }
    const alt = bestAlternativeForCompound(compound, vendor.name);
    const p = new URLSearchParams({ vendor: vendor.name });
    if (compound.name) p.set("compound", compound.name);
    if (alt) {
      p.set("alt", alt.name);
      p.set("altPath", `/go/${alt.slug}/${compound.slug}`);
    }
    const res = NextResponse.redirect(new URL(`/go/down?${p.toString()}`, request.url), 302);
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }

  // 6. 302 redirect to the supplier's product page, carrying the click id so
  //    the store can bind this exact click to the resulting order.
  //    Also append the supplier's own referral code (vendors.json
  //    referralParam / referralCode) so their affiliate cookie is set on
  //    arrival and they can credit the visit.
  let dest = match.url;
  try {
    const u = new URL(match.url);
    if (clickId != null) u.searchParams.set("vp_tid", String(clickId));
    if (vendor.referralParam && vendor.referralCode) {
      u.searchParams.set(vendor.referralParam, vendor.referralCode);
    }
    dest = u.toString();
  } catch {
    /* malformed URL — redirect as-is */
  }
  const res = NextResponse.redirect(dest, 302);
  // Keep these redirect URLs out of the search index and stop passing link
  // equity to supplier product pages. noindex requires crawlers to fetch the
  // URL, so robots.txt Disallow would be contradictory and is NOT used.
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  // A cached 302 = the click route never runs again, silently undercounting.
  res.headers.set("Cache-Control", "no-store, max-age=0, must-revalidate");
  return res;
}
