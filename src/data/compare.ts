import { guides, type ResearchArticle } from "@/data/research";

/**
 * The /compare hub is a single top-level index over every "X vs Y" head-to-head
 * already published in the research library (`section: "comparisons"`).
 *
 * Design rule: this file holds NO copy of its own. It derives the list from
 * `research.ts` so a new comparison article appears on the hub automatically.
 */

export interface ComparisonEntry {
  /** research slug, e.g. "retatrutide-vs-tirzepatide" */
  slug: string;
  /** full article title from research.ts */
  title: string;
  /** short description from research.ts */
  desc: string;
  /** primary compound name (from research.ts `compound`) */
  compound: string;
  /** the two sides of the comparison, derived from the slug */
  sides: [string, string];
  /** canonical live URL of the underlying article */
  href: string;
}

function titleCase(side: string): string {
  // Slugs are lowercased and hyphen-collapsed (e.g. "bpc157", "5-amino-1mq").
  // We only use this for the "A vs B" label; the real title is used as the link.
  if (!side) return "";
  return side
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

function parseSides(slug: string): [string, string] {
  const parts = slug.split("-vs-");
  if (parts.length >= 2) return [titleCase(parts[0]), titleCase(parts[1])];
  // Some comparison slugs use a hyphenated "-vs-" split differently; keep the
  // raw slug as both sides so the entry still renders.
  return [titleCase(slug), ""];
}

export const comparisons: ComparisonEntry[] = guides
  .filter((g: ResearchArticle) => g.section === "comparisons")
  .map((g) => {
    const [a, b] = parseSides(g.slug);
    return {
      slug: g.slug,
      title: g.title,
      desc: g.desc,
      compound: g.compound ?? "",
      sides: [a, b] as [string, string],
      href: `/research/${g.slug}`,
    };
  });

export const comparisonCount = comparisons.length;
