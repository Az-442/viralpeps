import { comparisons, type ComparisonEntry } from "@/data/compare";

/**
 * Progressive rollout state for the top-level /compare/<slug> pair pages.
 *
 * The hub (/compare) already links every comparison, but the pair pages are
 * being published in batches of 10 per cron run so the rollout is spread over
 * ~2 weeks instead of 37 URLs landing at once.
 *
 * `released` holds the slugs that have gone live. A cron appends 10 per run;
 * the /compare/[pair] route only resolves slugs in this list. Until a slug is
 * released the hub link falls back to the existing /research/<slug> article.
 */
export const released: string[] = [
 "ghkcu-vs-bpc157",
 "retatrutide-vs-tirzepatide",
 "semax-vs-selank",
 "tb500-vs-bpc157",
 "cjc1295-vs-ipamorelin",
 "tesamorelin-vs-sermorelin",
 "pt141-vs-melanotan2",
 "aod9604-vs-tesamorelin",
 "semaglutide-vs-tirzepatide",
 "retatrutide-vs-semaglutide",
 "oxytocin-vs-pt141",
 "ghkcu-vs-retinol",
 "cjc1295-vs-tesamorelin",
 "selank-vs-semax-adhd",
 "cjc1295-vs-sermorelin",
 "retatrutide-vs-survodutide",
 "tb-500-vs-ghk-cu",
 "mots-c-vs-5-amino-1mq",
 "epitalon-vs-thymalin",
 "tirzepatide-vs-survodutide",
 "kpv-vs-thymosin-alpha1",
 "kpv-vs-ll-37",
 "follistatin-344-vs-mgf",
 "cjc-1295-with-dac-vs-without-dac",
 "p21-vs-semax",
 "pt-141-vs-melanotan-ii-uk",
 "aod-9604-vs-mots-c",
 "cardiogen-vs-bpc-157",
 "ghk-cu-vs-ahk-cu",
 "survodutide-vs-mazdutide",
];

export function isReleased(slug: string): boolean {
  return released.includes(slug);
}

/** Next batch of comparison entries not yet released. */
export function nextBatch(size = 10): ComparisonEntry[] {
  const pending = comparisons.filter((c) => !released.includes(c.slug));
  return pending.slice(0, size);
}

export function pendingCount(): number {
  return comparisons.filter((c) => !released.includes(c.slug)).length;
}
