import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import HeaderNav from "@/components/HeaderNav";
import Footer from "@/components/Footer";
import BreadcrumbList from "@/components/BreadcrumbList";
import { JsonLd, SITE_URL } from "@/components/JsonLd";
import { comparisons } from "@/data/compare";
import { isReleased } from "@/data/compare-rollout";

export const dynamic = "force-static";
export const revalidate = 86400;

export async function generateStaticParams() {
  // Only released pairs get a top-level URL. Unreleased ones stay on /research.
  return comparisons
    .filter((c) => isReleased(c.slug))
    .map((c) => ({ pair: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pair: string }>;
}): Promise<Metadata> {
  const { pair } = await params;
  const c = comparisons.find((x) => x.slug === pair && isReleased(x.slug));
  if (!c) return {};
  return {
    title: c.title,
    description: c.desc,
    alternates: { canonical: `${SITE_URL}/compare/${c.slug}` },
    openGraph: { title: c.title, description: c.desc },
  };
}

export default async function ComparePairPage({
  params,
}: {
  params: Promise<{ pair: string }>;
}) {
  const { pair } = await params;
  const c = comparisons.find((x) => x.slug === pair && isReleased(x.slug));
  if (!c) notFound();

  const itemList = {
    "@type": "ItemList",
    name: "Peptide comparisons",
    numberOfItems: comparisons.length,
    itemListElement: comparisons.map((x, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: x.title,
      url: `${SITE_URL}/compare/${x.slug}`,
    })),
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Compare", item: `${SITE_URL}/compare` },
      { "@type": "ListItem", position: 3, name: c.title, item: `${SITE_URL}/compare/${c.slug}` },
    ],
  };

  // The full article body lives at /research/<slug>. This page is a canonical
  // doorway that carries the metadata + schema and hands readers to the body.
  return (
    <div className="min-h-screen bg-white">
      <HeaderNav current="/compare" />
      <BreadcrumbList
        items={[
          { label: "Home", href: "/" },
          { label: "Compare", href: "/compare" },
          { label: c.title },
        ]}
      />
      <JsonLd data={[itemList, breadcrumb]} />

      <main className="max-w-[76rem] mx-auto px-4 py-12">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3">{c.title}</h1>
        <p className="text-gray-600 leading-relaxed mb-6">{c.desc}</p>
        <Link
          href={`/research/${c.slug}`}
          className="inline-block px-5 py-3 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition"
        >
          Read the full comparison →
        </Link>
      </main>

      <Footer />
    </div>
  );
}
