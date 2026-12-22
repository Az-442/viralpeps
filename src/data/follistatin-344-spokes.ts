/**
 * Follistatin-344 silo spokes — content for /compound-guides/[slug].
 *
 * Each spoke targets a distinct keyword with its own SERP intent.
 * NO canonicals between spokes.
 * Prices are NEVER hardcoded here — the page renders them live from
 * src/data/follistatin-344-silo.ts, which reads compounds.json.
 *
 * Internal links use inline markdown: [text](/path)
 *
 * Follistatin-344 (FS-344 / FST-344) is a recombinant 344-amino-acid
 * glycoprotein isoform of the naturally occurring follistatin protein — a
 * myostatin (GDF-8) antagonist studied in muscle-growth and regeneration
 * research, supplied as a lyophilised research vial. Every spoke keeps the
 * research-use-only framing explicit.
 */

export type {
  Spoke,
  SpokeSection,
  SpokeFaq,
  SpokeSource,
} from "./follistatin-344-spokes-types";

import type { Spoke } from "./follistatin-344-spokes-types";
import { spokesA } from "./follistatin-344-spokes-a";
import { spokesB } from "./follistatin-344-spokes-b";

export const spokes: Spoke[] = [...spokesA, ...spokesB];

export function getSpoke(slug: string): Spoke | undefined {
  return spokes.find((s) => s.slug === slug);
}
