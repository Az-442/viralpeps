// Durable outbound-click logger for ViralPeps.
//
// Clicks are written directly to Neon Postgres (one INSERT per click).
// This replaced the old GitHub-file logger (clicks.json) which hit GitHub's
// 1 MB Contents API limit at 30,104 rows (8 MB) and silently dropped every
// click from 30 Oct 2026. The GitHub-file approach was a dead end: it also
// lost clicks to serverless instance recycling (in-RAM buffer), a 30-min
// flush delay, concurrent-write 409 conflicts, and per-instance rate limits.
//
// One INSERT per click is durable and correct. The redirect that accompanies
// each click is never blocked on a log-write failure (wrapped in try/catch,
// returns boolean, never throws).
//
// Uses @vercel/postgres `sql`, which reads POSTGRES_URL from env and pools
// connections through Vercel + Neon's pooler.

import { sql } from "@vercel/postgres";

export type ClickType = "vendor-site" | "product" | "vendor-profile";

/** In-memory row supplied by callers (timestamp added by Postgres DEFAULT). */
export interface ClickRow {
  type: ClickType;
  vendorSlug: string;
  vendorName?: string;
  compoundSlug?: string;
  destUrl?: string; // exact URL left to (for direct /go/{vendor} and /go/{vendor}/{compound})
  refPage?: string; // page the click happened on (referrer)
  visitorId?: string; // anonymous, one-way hash — lets us count unique humans
  ip?: string; // client IP (first x-forwarded-for hop) — for durable per-IP rate limiting
  isBot?: boolean; // true = identified non-human (blocklisted/honeypot/rate-tripped).
                   // Row is still written as an audit trail but is excluded from
                   // every dashboard/stat query, so it never inflates a count.
                   // Kept in sync with trafficClass for older queries.
  // MRC IVT 2.0 three-bucket classification. A boolean cannot express this.
  //   human   — a real user navigation, counted.
  //   givt    — Generally Invalid Traffic: prefetch/prerender, declared bots,
  //             honeypot hits, datacenter IPs. REMOVED from all counts.
  //   sivt    — Sophisticated Invalid Traffic: rate-tripped bursts. Segregated,
  //             never deleted.
  //   unknown — no usable signal (e.g. missing fetch metadata + no IP). Must
  //             not enter a count as if it were human.
  trafficClass?: "human" | "givt" | "sivt" | "unknown";
}

function resolveTrafficClass(row: ClickRow): string {
  if (row.trafficClass) return row.trafficClass;
  return row.isBot === true ? "givt" : "human";
}

/**
 * Record one outbound click as a single INSERT. Never throws — a failure only
 * means the click isn't counted; the redirect still proceeds. Returns true on
 * the new click id on success, null on failure or invalid row.
 */
export async function logClick(row: ClickRow): Promise<number | null> {
  try {
    if (!row || !row.vendorSlug) return null;

    const q = await sql`
      INSERT INTO clicks (
        click_type, vendor_slug, vendor_name, compound_slug,
        dest_url, ref_page, visitor_id, ip, is_bot, traffic_class
      ) VALUES (
        ${row.type}, ${row.vendorSlug}, ${row.vendorName ?? null},
        ${row.compoundSlug ?? null}, ${row.destUrl ?? null},
        ${row.refPage ?? null}, ${row.visitorId ?? null}, ${row.ip ?? null},
        ${row.isBot === true}, ${resolveTrafficClass(row)}
      )
      RETURNING id
    `;

    // The insert id IS the click id the supplier's store sends back as
    // click_ref on the eventual order, so it must be returned, not discarded.
    const id = q.rows[0]?.id;
    return id == null ? null : Number(id);
  } catch (err) {
    // Never throw on the redirect hot path — a log failure must not break the
    // outbound navigation. Log it so Vercel runtime logs surface the cause.
    console.warn("[click-logger] insert failed — click NOT persisted", err);
    return null;
  }
}
