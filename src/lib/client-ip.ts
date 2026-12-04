import type { NextRequest } from "next/server";

/**
 * Resolve the real client IP.
 *
 * ⚠️  VP IS behind Cloudflare. Verified live 4 Dec 2026:
 *   `server: cloudflare`, `cf-ray: ...-MAN`, and viralpeps.co.uk resolves to
 *   Cloudflare anycast IPs (104.21.69.175 / 172.67.210.252). Vercel sits
 *   behind it as the origin.
 *
 * HISTORY — why this file has flip-flopped:
 *   • v1 read `x-forwarded-for` → wrote the Cloudflare EDGE ip (162.158.x,
 *     172.6x/7x, 104.22.x). ~385 visitors collapsed onto ~15 edge ranges.
 *   • v2 (30 Nov) assumed "Vercel is NOT behind Cloudflare", dropped
 *     `cf-connecting-ip`, and promoted `x-vercel-forwarded-for`. That comment
 *     was simply false — Cloudflare was in front the whole time. Result: the
 *     774-of-971 Cloudflare-edge rows still in the table.
 *
 * FIX (this version) — trust `cf-connecting-ip`, but ONLY from Cloudflare.
 *   The header is trustworthy solely when a Cloudflare edge set it. A direct
 *   request to the Vercel origin (*.vercel.app) can forge ANY header, so the
 *   value is accepted only when the connecting peer is inside Cloudflare's
 *   published ranges. Otherwise we fall through to the Vercel-set headers.
 *
 * Precedence:
 *   1. cf-connecting-ip   — ONLY if the peer ip is in a Cloudflare range
 *   2. cf-pseudo-ipv4     — Cloudflare's fallback for dual-stack clients
 *   3. x-vercel-forwarded-for — set by Vercel, client values stripped
 *   4. x-real-ip
 *   5. x-forwarded-for    — left-most hop, last resort
 */

/** Cloudflare's published IPv4 ranges (https://www.cloudflare.com/ips-v4). */
const CLOUDFLARE_IPV4 = [
  "173.245.48.0/20",
  "103.21.244.0/22",
  "103.22.200.0/22",
  "103.31.4.0/22",
  "141.101.64.0/18",
  "108.162.192.0/18",
  "190.93.240.0/20",
  "188.114.96.0/20",
  "197.234.240.0/22",
  "198.41.128.0/17",
  "162.158.0.0/15",
  "104.16.0.0/13",
  "104.24.0.0/14",
  "172.64.0.0/13",
  "131.0.72.0/22",
];

/** Cloudflare's published IPv6 ranges (https://www.cloudflare.com/ips-v6). */
const CLOUDFLARE_IPV6 = [
  "2400:cb00::/32",
  "2606:4700::/32",
  "2803:f800::/32",
  "2405:b500::/32",
  "2405:8100::/32",
  "2a06:98c0::/29",
  "2c0f:f248::/32",
];

function ipv4ToInt(ip: string): number | null {
  const parts = ip.split(".");
  if (parts.length !== 4) return null;
  let out = 0;
  for (const p of parts) {
    const n = Number(p);
    if (!Number.isInteger(n) || n < 0 || n > 255) return null;
    out = out * 256 + n;
  }
  return out >>> 0;
}

function inIpv4Cidr(ip: string, cidr: string): boolean {
  const [net, bitsRaw] = cidr.split("/");
  const bits = Number(bitsRaw);
  const a = ipv4ToInt(ip);
  const b = ipv4ToInt(net);
  if (a === null || b === null || !Number.isInteger(bits)) return false;
  if (bits <= 0) return true;
  if (bits > 32) return false;
  // Compare the top `bits` bits.
  const mask = bits === 32 ? 0xffffffff : (0xffffffff << (32 - bits)) >>> 0;
  return (a & mask) === (b & mask);
}

function normaliseIpv6(ip: string): string {
  return ip.trim().toLowerCase().split("%")[0];
}

/** Expand an IPv6 address to 8 hextets, handling `::` compression and trailing v4. */
function expandIpv6(ip: string): number[] | null {
  let s = normaliseIpv6(ip);
  if (!s.includes(":")) return null;

  // Trailing embedded IPv4 (e.g. ::ffff:1.2.3.4) → convert to two hextets.
  const v4Match = s.match(/(\d+\.\d+\.\d+\.\d+)$/);
  if (v4Match) {
    const n = ipv4ToInt(v4Match[1]);
    if (n === null) return null;
    s = s.slice(0, -v4Match[1].length) + `${(n >>> 16).toString(16)}:${(n & 0xffff).toString(16)}`;
  }

  const halves = s.split("::");
  if (halves.length > 2) return null;
  const head = halves[0] ? halves[0].split(":") : [];
  const tail = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  const missing = 8 - head.length - tail.length;
  if (halves.length === 1 && head.length !== 8) return null;
  if (missing < 0) return null;
  const full = [...head, ...Array(halves.length === 2 ? missing : 0).fill("0"), ...tail];
  if (full.length !== 8) return null;

  const out: number[] = [];
  for (const h of full) {
    if (!/^[0-9a-f]{1,4}$/.test(h)) return null;
    out.push(parseInt(h, 16));
  }
  return out;
}

function inIpv6Cidr(ip: string, cidr: string): boolean {
  const [netStr, bitsStr] = cidr.split("/");
  const bits = Number(bitsStr);
  const addr = expandIpv6(ip);
  const net = expandIpv6(netStr);
  if (!addr || !net || !Number.isInteger(bits) || bits < 0 || bits > 128) return false;
  let remaining = bits;
  for (let i = 0; i < 8; i++) {
    if (remaining <= 0) break;
    const take = Math.min(16, remaining);
    const mask = take === 16 ? 0xffff : (0xffff << (16 - take)) & 0xffff;
    if ((addr[i] & mask) !== (net[i] & mask)) return false;
    remaining -= take;
  }
  return true;
}

/** True when `ip` is inside a published Cloudflare edge range. */
export function isCloudflareIp(ip: string | null | undefined): boolean {
  if (!ip) return false;
  const trimmed = ip.trim();
  if (!trimmed) return false;
  const bare = trimmed.startsWith("[") && trimmed.includes("]")
    ? trimmed.slice(1, trimmed.indexOf("]"))
    : trimmed;
  if (bare.includes(":")) {
    return CLOUDFLARE_IPV6.some((c) => inIpv6Cidr(bare, c));
  }
  return CLOUDFLARE_IPV4.some((c) => inIpv4Cidr(bare, c));
}

function firstHop(value: string | null): string | null {
  if (!value) return null;
  const first = value.split(",")[0]?.trim();
  return first || null;
}

/**
 * The peer address Vercel actually saw. This is the address we validate
 * against the Cloudflare ranges before trusting `cf-connecting-ip`.
 */
function peerIp(headers: Headers | NextRequest["headers"]): string | null {
  return (
    firstHop(headers.get("x-vercel-forwarded-for")) ||
    headers.get("x-real-ip")?.trim() ||
    firstHop(headers.get("x-forwarded-for"))
  );
}

export function clientIp(headers: Headers | NextRequest["headers"]): string {
  const peer = peerIp(headers);
  const peerIsCloudflare = isCloudflareIp(peer);

  // 1. cf-connecting-ip — only when the request demonstrably came via Cloudflare.
  if (peerIsCloudflare) {
    const cf = headers.get("cf-connecting-ip")?.trim();
    if (cf) return cf;

    const pseudo = headers.get("cf-pseudo-ipv4")?.trim();
    if (pseudo) {
      const last = pseudo.split(",").pop()?.trim();
      if (last) return last;
    }
  }

  // 2. Not via Cloudflare (direct origin hit) — never trust client-settable
  //    cf-* headers. Use only the Vercel-set headers.
  if (peer) return peer;

  return "0.0.0.0";
}

/**
 * True when the request reached us directly, bypassing Cloudflare.
 * Used to decide whether an origin lock is being violated.
 */
export function isDirectOriginHit(headers: Headers | NextRequest["headers"]): boolean {
  const peer = peerIp(headers);
  return !!peer && !isCloudflareIp(peer);
}
