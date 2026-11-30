import type { NextRequest } from "next/server";

/**
 * Resolve the real client IP.
 *
 * ⛔ VP runs on **Vercel**, NOT behind Cloudflare. Vercel's edge
 *   - OVERWRITES `x-forwarded-for` with the address it actually saw, and
 *   - STRIPS any client-supplied `x-vercel-forwarded-for`.
 * so `x-vercel-forwarded-for` is the one header a visitor cannot forge,
 * and it must come first.
 *
 * `cf-connecting-ip` is deliberately NOT read. It is only trustworthy when a
 * trusted Cloudflare proxy sets it; there is no Cloudflare in front of Vercel
 * here, so a bot can simply send the header and write its own IP into the
 * database. (If Cloudflare is ever added in front, re-introduce it FIRST and
 * gate it on an allowlist of Cloudflare IP ranges.)
 *
 * Precedence (most trustworthy first):
 *   1. x-vercel-forwarded-for  — set by Vercel, client-supplied values removed
 *   2. x-real-ip               — set by the edge for most requests
 *   3. x-forwarded-for         — left-most hop, last resort
 */
export function clientIp(headers: Headers | NextRequest["headers"]): string {
  const vercel = headers.get("x-vercel-forwarded-for");
  if (vercel) {
    const first = vercel.split(",")[0]?.trim();
    if (first) return first;
  }

  const real = headers.get("x-real-ip");
  if (real && real.trim()) return real.trim();

  const xff = headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }

  return "0.0.0.0";
}
