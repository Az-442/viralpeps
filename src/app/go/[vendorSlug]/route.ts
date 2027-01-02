import { NextRequest, NextResponse } from "next/server";
import vendorsData from "@/data/vendors.json";
import { logClick } from "@/lib/click-logger";
import { detectBot, visitorId } from "@/lib/click-guard";
import { clientIp } from "@/lib/client-ip";
import { allowClickDurable } from "@/lib/click-rate-limit";
import { isBlocklisted } from "@/lib/bot-trap";
import { checkNavigation } from "@/lib/click-nav-gate";
import { isVendorDead, bestAlternativeVendor } from "@/lib/vendor-alternative";
import { resolveDeadVendorSite } from "@/lib/dead-vendor-redirect";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ vendorSlug: string }> }
) {
  const { vendorSlug } = await params;

  const vendor = (vendorsData as any[]).find((v) => v.slug === vendorSlug);
  if (!vendor?.website) {
    return NextResponse.json({ error: "Vendor not found" }, { status: 404 });
  }

  // Log the outbound click (visit to the vendor's website) BEFORE redirecting.
  // Four gates, cheapest first: prefetch/navigation check (IAB: a prefetch is
  // not a click; MRC: it is GIVT), bot detection (headers), then behavioural
  // rate limiting (debounce + ceilings). Prefetches, bots and suppressed clicks
  // still get redirected normally — they are simply not counted.
  let clickId: number | null = null;
  try {
    const nav = checkNavigation(request.headers);
    // An explicit prefetch/prerender is GIVT: never counted, but still
    // redirected so the visitor experience is unchanged.
    if (nav.allow) {
      const bot = detectBot(request.headers);
      const vid = visitorId(request.headers);
      const ip = clientIp(request.headers);
      const verdict = bot.isBot
        ? { allow: false }
        : await allowClickDurable({ visitor: vid, ip, vendorSlug });
      // A honeypot hit is a positive bot identification — permanent, header-proof.
      const banned = await isBlocklisted(vid, ip);

      const trafficClass: "human" | "givt" | "sivt" = bot.isBot || banned
        ? "givt" // declared bot / honeypot / header-identified crawler
        : !verdict.allow
          ? "sivt" // rate-tripped burst — segregated, never deleted
          : "human";

      // Always write the row; traffic_class marks it as excluded from every
      // count while preserving the audit trail.
      clickId = await logClick({
        type: "vendor-site",
        vendorSlug,
        vendorName: vendor.name,
        destUrl: vendor.website,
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

  // Re-route: if this supplier's site is down, send the visitor to a live
  // supplier instead of a dead page — VialVerse/AuraVia take 70% of these,
  // split evenly, the rest of the live directory takes the remainder.
  if (isVendorDead(vendorSlug)) {
    const seed = visitorId(request.headers) || clientIp(request.headers) || "anon";
    const routed = resolveDeadVendorSite(vendor.name, seed);
    if (routed) {
      const res = NextResponse.redirect(routed.url, 302);
      res.headers.set("X-Robots-Tag", "noindex, nofollow");
      res.headers.set("Cache-Control", "no-store, max-age=0, must-revalidate");
      return res;
    }
    const alt = bestAlternativeVendor(vendorSlug);
    const p = new URLSearchParams({ vendor: vendor.name });
    if (alt) {
      p.set("alt", alt.name);
      p.set("altPath", `/go/${alt.slug}`);
    }
    const res = NextResponse.redirect(new URL(`/go/down?${p.toString()}`, request.url), 302);
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }

  // Carry the click id through as ?vp_tid so the supplier's store can bind
  // this exact click to the order. Without it a sale can never be attributed.
  // Also append the supplier's own referral code (vendors.json referralParam /
  // referralCode) so their affiliate cookie is set on arrival and they can
  // credit the visit. Only applied when the vendor record carries both fields.
  let dest = vendor.website;
  try {
    const u = new URL(vendor.website);
    if (clickId != null) u.searchParams.set("vp_tid", String(clickId));
    if (vendor.referralParam && vendor.referralCode) {
      u.searchParams.set(vendor.referralParam, vendor.referralCode);
    }
    dest = u.toString();
  } catch {
    /* malformed vendor URL — redirect as-is */
  }

  const res = NextResponse.redirect(dest, 302);
  // Keep these redirect URLs out of the search index and stop passing link
  // equity to supplier sites. noindex requires crawlers to fetch the URL, so
  // robots.txt Disallow would be contradictory and is deliberately NOT used.
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  // A cached 302 = the click route never runs again for that visitor, silently
  // undercounting. Never let an edge or browser cache this redirect.
  res.headers.set("Cache-Control", "no-store, max-age=0, must-revalidate");
  return res;
}
