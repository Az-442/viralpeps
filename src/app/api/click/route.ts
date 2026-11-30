import { NextRequest, NextResponse } from "next/server";
import { logClick } from "@/lib/click-logger";
import { detectBot, visitorId } from "@/lib/click-guard";
import { clientIp } from "@/lib/client-ip";
import { allowClickDurable } from "@/lib/click-rate-limit";
import { isBlocklisted } from "@/lib/bot-trap";
import { isPrefetch } from "@/lib/click-nav-gate";

export const runtime = "nodejs";

// POST /api/click
// Body: { type, vendorSlug, vendorName?, compoundSlug?, destUrl?, refPage? }
// Used by client-side instrumentation of direct outbound anchors that bypass
// the /go/ routes (e.g. "Visit {vendor}" buttons linking straight to
// vendor.website). Logging is fire-and-forget; we return ok even if the
// persistence is rate-guarded, so the navigation is never blocked.
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, vendorSlug, vendorName, compoundSlug, destUrl, refPage } = body || {};

    if (!vendorSlug || typeof vendorSlug !== "string") {
      return NextResponse.json({ ok: false, error: "vendorSlug required" }, { status: 400 });
    }
    const validTypes = ["vendor-site", "product", "vendor-profile"];
    const clickType = validTypes.includes(type) ? type : "vendor-site";

    // Skip logging for bots / prefetchers — same rule as the /go/ routes.
    // NOTE: an XHR/fetch POST can never carry `sec-fetch-mode: navigate`, so
    // the full navigation gate would reject every legitimate call. Only the
    // explicit prefetch/prerender signal applies to this route.
    if (isPrefetch(request.headers)) {
      return NextResponse.json({ ok: true, skipped: "prefetch" });
    }
    if (detectBot(request.headers).isBot) {
      return NextResponse.json({ ok: true, skipped: "bot" });
    }

    const ip = clientIp(request.headers);

    // Durable rate limit — skip the write if the visitor/IP is over a ceiling.
    const vid = visitorId(request.headers);
    const verdict = await allowClickDurable({
      visitor: vid,
      ip,
      vendorSlug,
      compoundSlug: typeof compoundSlug === "string" ? compoundSlug : undefined,
    });
    // A honeypot hit is a positive bot identification — permanent, header-proof.
    const banned = await isBlocklisted(vid, ip);
    const counted = verdict.allow && !banned;

    const trafficClass: "human" | "givt" | "sivt" = banned
      ? "givt" // honeypot / blocklisted
      : !verdict.allow
        ? "sivt" // rate-tripped burst — segregated, never deleted
        : "human";

    // Always write the row; traffic_class marks it as excluded from every count
    // so the audit trail survives without polluting stats.
    await logClick({
      type: clickType,
      vendorSlug,
      vendorName: typeof vendorName === "string" ? vendorName : undefined,
      compoundSlug: typeof compoundSlug === "string" ? compoundSlug : undefined,
      destUrl: typeof destUrl === "string" ? destUrl : undefined,
      refPage: typeof refPage === "string" ? refPage : undefined,
      visitorId: vid,
      ip,
      trafficClass,
      isBot: !counted,
    });

    if (!counted) {
      const reason = banned ? "blocklisted" : !verdict.allow ? verdict.reason : "rate";
      return NextResponse.json({ ok: true, skipped: reason });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true }); // never fail the client click
  }
}
