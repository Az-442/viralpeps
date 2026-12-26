import type { Metadata } from "next";
import Link from "next/link";
import HeaderNav from "@/components/HeaderNav";
import Footer from "@/components/Footer";
import BreadcrumbList from "@/components/BreadcrumbList";
import { JsonLd, SITE_URL, SITE_NAME } from "@/components/JsonLd";
import { comparisons, comparisonCount } from "@/data/compare";
import { isReleased } from "@/data/compare-rollout";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Peptide Comparisons UK: Head-to-Head Compound Guides",
  description:
    "Side-by-side UK comparisons of research peptides — mechanism, evidence, dosing and price, with every head-to-head guide indexed in one place.",
  alternates: { canonical: "https://www.viralpeps.co.uk/compare" },
};

// Group by the leading compound so the hub reads as a directory rather than a
// flat wall of 29 links. Compound names in research.ts have spelling variants
// ("AOD 9604" vs "AOD-9604", "PT-141" vs "PT-141 (Bremelanotide)"), so we
// normalise before grouping and use the most common display spelling.
function normKey(name: string): string {
  return name
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/[^a-z0-9]/g, "")
    .trim();
}

function groupByCompound() {
  const groups = new Map<string, { label: string; items: typeof comparisons }>();
  for (const c of comparisons) {
    const key = normKey(c.compound || "other");
    if (!groups.has(key)) groups.set(key, { label: c.compound || "Other", items: [] });
    groups.get(key)!.items.push(c);
  }
  return Array.from(groups.values()).sort((a, b) => a.label.localeCompare(b.label));
}

export default function CompareIndex() {
  const groups = groupByCompound();

  const itemList = {
    "@type": "ItemList",
    name: "Peptide comparisons",
    numberOfItems: comparisonCount,
    itemListElement: comparisons.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.title,
      url: `${SITE_URL}${c.href}`,
    })),
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Compare", item: `${SITE_URL}/compare` },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <HeaderNav current="/compare" />

      <BreadcrumbList items={[{ label: "Home", href: "/" }, { label: "Compare" }]} />

      <JsonLd data={[itemList, breadcrumb]} />

      <section className="bg-gradient-to-br from-[#0b1a2e] via-[#162d50] to-[#0f1f38] text-white">
        <div className="max-w-[76rem] mx-auto px-4 py-10 md:py-14">
          <span className="text-[10px] font-bold text-emerald-300 bg-emerald-900/40 px-2.5 py-1 rounded-full uppercase tracking-widest">
            Head-to-Head
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3 mt-4">
            Peptide Comparisons UK
          </h1>
          <p className="text-blue-200 text-sm md:text-base max-w-3xl leading-relaxed">
            Every side-by-side comparison in our research library, indexed in one place —
            {" "}{comparisonCount} head-to-head guides covering mechanism, evidence, dosing and UK pricing.
          </p>
        </div>
      </section>

      <div className="bg-amber-50 border-b border-amber-100">
        <div className="max-w-[76rem] mx-auto px-4 py-2.5 text-center">
          <p className="text-[11px] text-amber-800/80 leading-relaxed">
            For educational and research reference only. Not medical advice. All peptides referenced are
            for in-vitro research use only and are not for human consumption.
          </p>
        </div>
      </div>

      <main className="max-w-[76rem] mx-auto px-4 py-12">
        {groups.map((group) => (
          <section key={group.label} className="mb-12 last:mb-0">
            <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">
              {group.label} comparisons
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={isReleased(c.slug) ? `/compare/${c.slug}` : c.href}
                    className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-blue-400 hover:shadow-sm transition"
                  >
                    <h3 className="text-[15px] font-semibold text-gray-900 leading-snug mb-2">
                      {c.title}
                    </h3>
                    <p className="text-[13px] text-gray-600 leading-relaxed line-clamp-3">
                      {c.desc}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {comparisonCount === 0 && (
          <p className="text-sm text-gray-500">No comparisons published yet.</p>
        )}
      </main>

      <Footer />
    </div>
  );
}
