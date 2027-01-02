// Dead-supplier traffic re-routing.
//
// When a supplier's site is down, its /go/ links must not send a visitor to a
// dead page. Instead we redirect the click to a live supplier that actually
// stocks the same compound:
//
//   - Retatrutide / Tirzepatide / Semaglutide → BoltPens (always)
//   - every other compound → VialVerse or AuraVia Research, 70% of redirects
//     combined (split evenly between the two), the remaining 30% any other
//     live vendor that stocks the compound.
//   - a compound sold by neither VialVerse nor AuraVia → any other live vendor
//     that stocks it (falls back to the BoltPens compound page if none).
//
// Lanes are chosen deterministically per (visitor, compound, vendor) so a
// refresh by the same person keeps the same destination while the overall
// split stays even and random across visitors.

import compoundsData from "@/data/compounds.json";
import vendorsData from "@/data/vendors.json";

type Vendor = {
  slug: string;
  name: string;
  website: string;
  referralParam?: string;
  referralCode?: string;
  _autoChecks?: { live?: boolean };
};
type Source = { vendor: string; url?: string };

const vendors = vendorsData as Vendor[];

/** North-star suppliers that must receive dead-vendor traffic. */
export const PRIORITY_SLUGS = ["vialverse", "auravia-research"] as const;
const BOLT_SLUG = "boltpens";

/** Compounds that always route to BoltPens, whatever the dead vendor sold. */
export const BOLT_COMPOUNDS = new Set(["retatrutide", "tirzepatide", "semaglutide"]);

/** Combined share of non-Bolt redirects that go to VialVerse + AuraVia. */
const PRIORITY_SHARE = 0.7;

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function isUp(v: Vendor | undefined): boolean {
  return !!v && !!v.website && v._autoChecks?.live !== false;
}

function findCompound(slug: string): any | null {
  const list = compoundsData as any[];
  const master = list.find((c) => c.slug === slug && !c.compareSlug);
  if (master) return master;
  return list.find((c) => c.slug === slug) || null;
}

function sourceFor(compound: any, vendorName: string): Source | undefined {
  return (compound.sources || []).find((s: Source) => s.vendor === vendorName);
}

/** Every live supplier that stocks this compound, excluding the dead one. */
function liveStocks(compound: any, deadVendorName: string): { vendor: Vendor; source: Source }[] {
  const out: { vendor: Vendor; source: Source }[] = [];
  for (const s of (compound.sources || []) as Source[]) {
    if (!s?.url || s.vendor === deadVendorName) continue;
    const v = vendors.find((x) => x.name === s.vendor);
    if (isUp(v)) out.push({ vendor: v as Vendor, source: s });
  }
  // de-dupe on vendor slug (a compound can list several sizes of one vendor)
  const seen = new Set<string>();
  return out.filter((x) => (seen.has(x.vendor.slug) ? false : (seen.add(x.vendor.slug), true)));
}

export interface DeadRoute {
  /** Destination URL (may carry the supplier's own referral param). */
  url: string;
  /** Vendor the visitor is being sent to. */
  vendor: { slug: string; name: string };
}

/**
 * Decide where a dead supplier's product click should land.
 * `seed` is a stable per-visitor key (visitor id) so the split is random
 * across visitors but sticky for one person.
 */
export function resolveDeadProductClick(
  compoundSlug: string,
  deadVendorName: string,
  seed: string
): DeadRoute | null {
  const compound = findCompound(compoundSlug);

  // 1. BoltPens first for the three compounds it exclusively serves.
  if (BOLT_COMPOUNDS.has(compoundSlug)) {
    const bolt = vendors.find((v) => v.slug === BOLT_SLUG);
    if (isUp(bolt) && compound) {
      const src = sourceFor(compound, bolt!.name);
      if (src?.url) return { url: src.url, vendor: { slug: bolt!.slug, name: bolt!.name } };
    }
    // BoltPens does not list Semaglutide — send that to a live supplier that does.
  }

  if (!compound) return null;
  const stocks = liveStocks(compound, deadVendorName);
  if (stocks.length === 0) return null;

  const prio = stocks.filter((x) => (PRIORITY_SLUGS as readonly string[]).includes(x.vendor.slug));
  const others = stocks.filter((x) => !(PRIORITY_SLUGS as readonly string[]).includes(x.vendor.slug));

  const r = (hash(`${seed}|${compoundSlug}|${deadVendorName}`) % 1000) / 1000; // 0..1
  const pickPrio = prio.length > 0 && (others.length === 0 || r < PRIORITY_SHARE);

  let chosen: { vendor: Vendor; source: Source };
  if (pickPrio) {
    // Even, random split between the priority suppliers that stock it.
    chosen = prio[hash(`${seed}|${compoundSlug}|prio`) % prio.length];
  } else {
    chosen = others[hash(`${seed}|${compoundSlug}|other`) % others.length];
  }

  let dest = chosen.source.url as string;
  try {
    const u = new URL(dest);
    if (chosen.vendor.referralParam && chosen.vendor.referralCode) {
      u.searchParams.set(chosen.vendor.referralParam, chosen.vendor.referralCode);
    }
    dest = u.toString();
  } catch {
    /* keep raw url */
  }
  return { url: dest, vendor: { slug: chosen.vendor.slug, name: chosen.vendor.name } };
}

/** Where a dead supplier's plain /go/[slug] click should land. */
export function resolveDeadVendorSite(deadVendorName: string, seed: string): DeadRoute | null {
  const live = vendors.filter((v) => isUp(v) && v.name !== deadVendorName);
  if (live.length === 0) return null;

  const prio = live.filter((v) => (PRIORITY_SLUGS as readonly string[]).includes(v.slug));
  const others = live.filter((v) => !(PRIORITY_SLUGS as readonly string[]).includes(v.slug));

  const r = (hash(`${seed}|site|${deadVendorName}`) % 1000) / 1000;
  const pickPrio = prio.length > 0 && (others.length === 0 || r < PRIORITY_SHARE);
  const chosen = pickPrio
    ? prio[hash(`${seed}|site|prio`) % prio.length]
    : others[hash(`${seed}|site|other`) % others.length];

  return { url: chosen.website, vendor: { slug: chosen.slug, name: chosen.name } };
}
