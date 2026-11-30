/**
 * Prefetch / prerender gate for the outbound `/go/` click routes.
 *
 * ⛔ THE BIGGEST SOURCE OF INFLATED CLICK COUNTS IS NOT BOTS — IT IS PREFETCH.
 *
 * Next.js `<Link>` prefetches every link that enters the viewport, in
 * PRODUCTION ONLY (never in `next dev`, which is why it is so easy to miss).
 * A supplier price table puts 10–30 `/go/` links on screen at once, so every
 * visitor who merely SCROLLS generated a "click" for each visible row.
 *
 * The standards are unambiguous:
 *   - IAB Click Measurement Guidelines: "Prefetch requests should NOT be
 *     counted as clicks until subsequent user-initiated action occurs."
 *   - MRC IVT 2.0 lists "Pre-fetch or pre-rendered traffic" as GIVT
 *     (Generally Invalid Traffic) — it must be REMOVED, not merely flagged.
 *
 * Belt and braces: every `/go/` link also carries `prefetch={false}` (or is a
 * plain `<a>`). This server-side gate catches anything that slips through —
 * framework prefetch, speculative-rules prerender, browser link hovering,
 * email scanners, antivirus safe-link rewriters.
 */

export type NavigationVerdict =
  | { allow: true }
  | { allow: false; reason: "prefetch" | "not-a-navigation" };

/** Values of Sec-Purpose / Purpose / X-Purpose that mean "not a real click". */
const NON_NAV_PURPOSES = ["prefetch", "prerender", "preload"];

function purposeRejected(headers: Headers): boolean {
  for (const name of ["sec-purpose", "purpose", "x-purpose", "x-moz"]) {
    const v = headers.get(name);
    if (!v) continue;
    const low = v.toLowerCase();
    if (NON_NAV_PURPOSES.some((p) => low.includes(p))) return true;
  }
  return false;
}

/**
 * True when the request is explicitly a prefetch/prerender rather than a
 * user-initiated navigation. Use this on routes reachable by fetch()/XHR,
 * where `sec-fetch-mode` is never `navigate` and the full gate would reject
 * legitimate calls.
 */
export function isPrefetch(headers: Headers): boolean {
  return purposeRejected(headers);
}

/**
 * Decide whether an inbound `/go/` request is a genuine user navigation.
 *
 * Treats MISSING fetch metadata as *unknown*, not as a bot: Firefox and
 * Safari do not send `Sec-Fetch-*` consistently, and hard-failing on absence
 * would silently discard real clicks (undercounting is the same crime as
 * overcounting). Only an explicit prefetch/prerender signal, or an explicit
 * non-navigate mode, is rejected.
 */
export function checkNavigation(headers: Headers): NavigationVerdict {
  if (purposeRejected(headers)) {
    return { allow: false, reason: "prefetch" };
  }

  const mode = headers.get("sec-fetch-mode");
  if (mode && mode.toLowerCase() !== "navigate") {
    return { allow: false, reason: "not-a-navigation" };
  }

  const dest = headers.get("sec-fetch-dest");
  // `document` = top-level navigation. `empty` covers fetch()/XHR, which is
  // what a JS prefetch or tracking pixel sends.
  if (dest && dest.toLowerCase() !== "document") {
    return { allow: false, reason: "not-a-navigation" };
  }

  return { allow: true };
}
