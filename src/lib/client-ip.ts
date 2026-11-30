import type { NextRequest } from "next/server";

/**
 * Resolve the real client IP.
 *
 * Vercel sits behind Cloudflare-style edge proxies, so `x-forwarded-for`
 * frequently carries the *edge* address rather than the visitor's. When that
 * happens every visitor collapses onto one of ~15 Cloudflare ranges and the
 * per-IP rate limiter and bot heuristics see a single giant "visitor".
 *
 * Precedence (most trustworthy first):
 *   1. cf-connecting-ip   — set by Cloudflare to the true origin IP
 *   2. x-real-ip          — set by many reverse proxies (incl. Vercel)
 *   3. x-forwarded-for    — left-most hop, but often the edge itself
 */
export function clientIp(headers: Headers | NextRequest["headers"]): string {
  const cf = headers.get("cf-connecting-ip");
  if (cf && cf.trim()) return cf.trim();

  const real = headers.get("x-real-ip");
  if (real && real.trim()) return real.trim();

  const xff = headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }

  return "0.0.0.0";
}
