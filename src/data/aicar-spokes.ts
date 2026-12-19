/**
 * AICAR silo spokes — content for /compound-guides/[slug].
 *
 * Each spoke targets a distinct keyword with its own SERP intent.
 * NO canonicals between spokes.
 * Prices are NEVER hardcoded here — the page renders them live from
 * src/data/aicar-silo.ts, which reads compounds.json.
 *
 * Internal links use inline markdown: [text](/path)
 *
 * AICAR (acadesine, 5-aminoimidazole-4-carboxamide ribonucleotide) is a
 * nucleoside analogue studied as an AMPK activator, supplied as a
 * lyophilised research vial. It is often sold alongside peptides but is
 * not a peptide chain. Every spoke keeps the research-use-only framing
 * explicit.
 */

export type { Spoke, SpokeSection, SpokeFaq, SpokeSource } from "./aicar-spokes-types";

import type { Spoke } from "./aicar-spokes-types";
import { spokesA } from "./aicar-spokes-a";
import { spokesB } from "./aicar-spokes-b";

export const spokes: Spoke[] = [...spokesA, ...spokesB];

export function getSpoke(slug: string): Spoke | undefined {
  return spokes.find((s) => s.slug === slug);
}
