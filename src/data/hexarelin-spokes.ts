/**
 * Hexarelin silo spokes — content for /compound-guides/[slug].
 *
 * Each spoke targets a distinct keyword with its own SERP intent.
 * NO canonicals between spokes.
 * Prices are NEVER hardcoded here — the page renders them live from
 * src/data/hexarelin-silo.ts, which reads compounds.json.
 *
 * Internal links use inline markdown: [text](/path)
 *
 * Hexarelin (examorelin) is a synthetic hexapeptide GHS-R1a agonist supplied
 * as a lyophilised research vial. Every spoke keeps the research-use-only
 * framing explicit.
 */

export type { Spoke, SpokeSection, SpokeFaq, SpokeSource } from "./hexarelin-spokes-types";

import type { Spoke } from "./hexarelin-spokes-types";
import { spokesA } from "./hexarelin-spokes-a";
import { spokesB } from "./hexarelin-spokes-b";
import { spokesC } from "./hexarelin-spokes-c";

export const spokes: Spoke[] = [...spokesA, ...spokesB, ...spokesC];

export function getSpoke(slug: string): Spoke | undefined {
  return spokes.find((s) => s.slug === slug);
}
