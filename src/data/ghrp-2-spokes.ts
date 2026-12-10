import type { Spoke } from "./ghrp-2-spokes-types";
import { spokesA } from "./ghrp-2-spokes-a";
import { spokesB } from "./ghrp-2-spokes-b";
import { spokesC } from "./ghrp-2-spokes-c";

/**
 * GHRP-2 silo spokes — content for /compound-guides/[slug].
 *
 * Each spoke targets a distinct keyword with its own SERP intent.
 * NO canonicals between spokes.
 * Prices are NEVER hardcoded here — the page renders them live from
 * src/data/ghrp-2-silo.ts, which reads compounds.json.
 *
 * Internal links use inline markdown: [text](/path)
 *
 * GHRP-2 (pralmorelin) is a single synthetic hexapeptide GHS-R1a agonist
 * supplied as a lyophilised research vial. Every spoke keeps the
 * research-use-only framing explicit.
 */

export type { Spoke, SpokeSection, SpokeFaq, SpokeSource } from "./ghrp-2-spokes-types";

export const spokes: Spoke[] = [...spokesA, ...spokesB, ...spokesC];

export function getSpoke(slug: string): Spoke | undefined {
  return spokes.find((s) => s.slug === slug);
}
