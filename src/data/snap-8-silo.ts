import compounds from "@/data/compounds.json";
import trustScore from "@/data/trustscore-autocheck.json";
import vendors from "@/data/vendors.json";

/**
 * Shared data + helpers for the SNAP-8 silo (hub + 6 spoke pages).
 * SINGLE SOURCE OF TRUTH — the hub and every spoke read from here.
 * Prices come live from compounds.json (refreshed weekly by the scraper).
 * Never hardcode prices in page markup.
 *
 * SNAP-8 is a SINGLE synthetic octapeptide (acetyl octapeptide-3, CAS
 * 868844-74-0) — not a blend — so per-mg is directly comparable across
 * listings of the same pack mass.
 *
 * Two data hygiene guards, both needed for this compound:
 *  - pack labels can be junk (a HiPeptides listing carries an image URL in
 *    `dosage`) → sanitisePackLabel() rejects anything that looks like a URL.
 *  - `options[]` arrays (UK Peptides, Dr P Research) expand to one row per pack.
 * Vendor slugs resolve against vendors.json (vendorSlugFor) so /go/ links do
 * not 404 on vendors whose slug does not derive from their display name.
 */

export interface Snap8Row {
  /** Row identity — vendor + pack + price, unique per price listing. */
  key: string;
  vendor: string;
  vendorSlug: string;
  verified: boolean;
  /** Human-readable pack label, e.g. "80mg" / "80mg pen" / "25 mg". */
  pack: string;
  price: number;
  priceLabel: string;
  perMg: number | null;
  perMgLabel: string;
  url: string;
  inStock: boolean;
  trustScore: number | null;
}

export interface Snap8Stats {
  suppliers: number;
  products: number;
  minPrice: number;
  maxPrice: number;
  avgPrice: number;
  bestPerMg: number | null;
  bestPerMgVendor: string | null;
  topTrustScore: number | null;
  topTrustVendor: string | null;
  packs: number;
}

const snap8Compound = (compounds as any[]).find((c) => c?.slug === "snap-8");

/** Parse "£94.99" → 94.99 (returns NaN for junk). */
export function parsePrice(price: string): number {
  return parseFloat(String(price || "").replace(/[£$€,]/g, ""));
}

/** "80mg" / "80 mg" / "80mg pen" / "25 mg" → mg figure. */
export function mgFromLabel(label: string): number | null {
  const m = String(label || "").match(/([\d.]+)\s*mg/i);
  if (!m) return null;
  const mg = parseFloat(m[1]);
  return mg > 0 ? mg : null;
}

/** Reject image URLs / empty labels before they reach the table. */
export function sanitisePackLabel(raw: unknown): string {
  const s = String(raw ?? "").trim();
  if (!s) return "—";
  if (/^https?:\/\//i.test(s)) return "—";
  if (/\.(webp|jpe?g|png|gif)(\?.*)?$/i.test(s)) return "—";
  return s;
}

function slugifyVendor(name: string): string {
  return String(name || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Vendor name → vendors.json slug (fallback: synthesised). */
const VENDOR_SLUGS = new Map(
  (vendors as any[]).map((v) => [v.name, v.slug as string])
);

export function vendorSlugFor(name: string): string {
  return VENDOR_SLUGS.get(name) || slugifyVendor(name);
}

const VERIFIED_VENDORS = new Set(
  (vendors as any[]).filter((v) => v?.verified).map((v) => v.name)
);

function trustFor(vendorSlug: string): number | null {
  const entry = (trustScore as any)[vendorSlug];
  if (!entry) return null;
  let score = 0;
  const home = entry.home || {};
  const secondary = entry.secondary || {};
  if (entry.live) score += 10;
  if (home.status === 200) score += 5;
  if (home.coa || secondary.coa) score += 25;
  if (home.ruo || secondary.ruo) score += 5;
  if (home.review || secondary.review) score += 10;
  if (home.shipping || secondary.shipping) score += 5;
  if (home.contact || secondary.contact) score += 10;
  if (home.title) score += 5;
  return Math.min(100, score);
}

/**
 * Every SNAP-8 price listing, normalised. Options arrays (multi-pack vendors)
 * are expanded into one row per pack; junk prices are dropped rather than
 * rendered as £0.00.
 */
export function getSnap8Rows(): Snap8Row[] {
  if (!snap8Compound?.sources) return [];
  const rows: Snap8Row[] = [];
  for (const s of snap8Compound.sources as any[]) {
    const vendorSlug = vendorSlugFor(s.vendor);
    const verified = VERIFIED_VENDORS.has(s.vendor);
    const trustScoreValue = trustFor(vendorSlug);

    if (Array.isArray(s.options) && s.options.length > 0) {
      for (const opt of s.options) {
        const price = parsePrice(opt.price);
        if (!Number.isFinite(price) || price <= 0) continue;
        const pack = sanitisePackLabel(opt.size);
        const mg = mgFromLabel(pack);
        rows.push({
          key: `${vendorSlug}|${opt.size}|${price.toFixed(2)}`,
          vendor: s.vendor,
          vendorSlug,
          verified,
          pack,
          price,
          priceLabel: `£${price.toFixed(2)}`,
          perMg: mg ? Math.round((price / mg) * 100) / 100 : null,
          perMgLabel: mg ? `£${(price / mg).toFixed(2)}/mg` : "—",
          url: s.url,
          inStock: s.inStock !== false,
          trustScore: trustScoreValue,
        });
      }
      continue;
    }

    const price = parsePrice(s.price);
    if (!Number.isFinite(price) || price <= 0) continue;
    const pack = sanitisePackLabel(s.dosage || s.note || "—");
    const mg = mgFromLabel(pack);
    rows.push({
      key: `${vendorSlug}|${price.toFixed(2)}|${pack}`,
      vendor: s.vendor,
      vendorSlug,
      verified,
      pack,
      price,
      priceLabel: `£${price.toFixed(2)}`,
      perMg: mg ? Math.round((price / mg) * 100) / 100 : null,
      perMgLabel: mg ? `£${(price / mg).toFixed(2)}/mg` : "—",
      url: s.url,
      inStock: s.inStock !== false,
      trustScore: trustScoreValue,
    });
  }
  return rows;
}

/** Price ascending (ties broken by vendor name for stable output). */
export function sortByPrice(rows: Snap8Row[]): Snap8Row[] {
  return [...rows].sort((a, b) => a.price - b.price || a.vendor.localeCompare(b.vendor));
}

/** Price-per-mg ascending — rows without a mg figure sink to the bottom. */
export function sortByPricePerMg(rows: Snap8Row[]): Snap8Row[] {
  return [...rows].sort((a, b) => {
    if (a.perMg === null && b.perMg === null) return a.price - b.price;
    if (a.perMg === null) return 1;
    if (b.perMg === null) return -1;
    return a.perMg - b.perMg || a.price - b.price;
  });
}

/** TrustScore descending (verified vendors first, then price). */
export function sortByTrust(rows: Snap8Row[]): Snap8Row[] {
  return [...rows].sort((a, b) => {
    const av = a.verified ? 1 : 0;
    const bv = b.verified ? 1 : 0;
    if (av !== bv) return bv - av;
    const at = a.trustScore ?? 0;
    const bt = b.trustScore ?? 0;
    if (at !== bt) return bt - at;
    return a.price - b.price;
  });
}

export function getSnap8Stats(): Snap8Stats {
  const rows = getSnap8Rows();
  const prices = rows.map((r) => r.price);
  const perMgRows = rows.filter((r) => r.perMg !== null);
  const bestPerMgRow = perMgRows.length
    ? perMgRows.reduce((min, r) => (r.perMg! < min.perMg! ? r : min))
    : null;
  const packs = new Set(
    rows.map((r) => r.pack).filter((p) => p && p !== "—")
  );
  const scored = rows.filter((r) => r.verified && r.trustScore !== null);
  const topTrustRow = scored.length
    ? scored.reduce((best, r) => (r.trustScore! > best.trustScore! ? r : best))
    : null;
  return {
    suppliers: new Set(rows.map((r) => r.vendor)).size,
    products: rows.length,
    minPrice: prices.length ? Math.min(...prices) : 0,
    maxPrice: prices.length ? Math.max(...prices) : 0,
    avgPrice: prices.length
      ? prices.reduce((a, b) => a + b, 0) / prices.length
      : 0,
    bestPerMg: bestPerMgRow?.perMg ?? null,
    bestPerMgVendor: bestPerMgRow?.vendor ?? null,
    topTrustScore: topTrustRow?.trustScore ?? null,
    topTrustVendor: topTrustRow?.vendor ?? null,
    packs: packs.size,
  };
}

export const snap8 = snap8Compound;

/** The 6 silo spokes — ordering here drives the hub tile grid. */
export const SNAP8_SPOKES = [
  {
    slug: "where-to-buy-snap-8-uk",
    num: "01",
    title: "Where to Buy SNAP-8 UK",
    desc: "Verified UK suppliers of the SNAP-8 octapeptide, pack sizes and what to check before ordering.",
    icon: "cart",
    metric: "from" as const,
  },
  {
    slug: "cheapest-snap-8-uk",
    num: "02",
    title: "Cheapest SNAP-8 UK",
    desc: "Lowest verified price per milligram of SNAP-8, updated weekly from live listings.",
    icon: "coin",
    metric: "perMg" as const,
  },
  {
    slug: "snap-8-price-comparison-uk",
    num: "03",
    title: "SNAP-8 Price Comparison UK",
    desc: "Full side-by-side price table across every UK SNAP-8 listing we track, by strength and format.",
    icon: "chart",
    metric: "range" as const,
  },
  {
    slug: "buy-snap-8-online-uk",
    num: "04",
    title: "Buy SNAP-8 Online UK",
    desc: "Ordering, payment methods and delivery expectations from UK SNAP-8 suppliers.",
    icon: "card",
    metric: "typical" as const,
  },
  {
    slug: "snap-8-supplier-uk",
    num: "05",
    title: "SNAP-8 Supplier UK",
    desc: "How to verify a SNAP-8 supplier's COAs, purity and TrustScore before you buy.",
    icon: "swap",
    metric: "trust" as const,
    badge: "Verified" as const,
  },
  {
    slug: "best-snap-8-peptide",
    num: "06",
    title: "Best SNAP-8 Peptide",
    desc: "Ranked by independent TrustScore, purity verification and price per milligram.",
    icon: "star",
    metric: "trust" as const,
  },
] as const;
