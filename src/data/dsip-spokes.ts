import type { Spoke } from "./dsip-spokes-types";
import { spokesA } from "./dsip-spokes-a";
import { spokesB } from "./dsip-spokes-b";

/**
 * DSIP silo spokes — content for /compound-guides/[slug].
 *
 * Each spoke targets a distinct keyword with its own SERP intent.
 * NO canonicals between spokes.
 * Prices are NEVER hardcoded here — the page renders them live from
 * src/data/dsip-silo.ts, which reads compounds.json.
 *
 * Internal links use inline markdown: [text](/path)
 *
 * DSIP (delta sleep-inducing peptide) is a nine-amino-acid nonapeptide
 * (CAS 69431-45-4) sold as a lyophilised research vial. Every spoke keeps the
 * research-use-only framing explicit.
 */

export type { Spoke, SpokeSection, SpokeFaq, SpokeSource } from "./dsip-spokes-types";

export const spokes: Spoke[] = [...spokesA, ...spokesB];

export function getSpoke(slug: string): Spoke | undefined {
  return spokes.find((s) => s.slug === slug);
}
