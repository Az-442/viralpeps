import { notFound } from "next/navigation";
import Link from "next/link";
import vendors from "@/data/vendors.json";
import compounds from "@/data/compounds.json";
import HeaderNav from "@/components/HeaderNav";
import Footer from "@/components/Footer";
import HoneypotLink from "@/components/HoneypotLink";
import ProductImage from "@/components/ProductImage";
import VendorLogo from "@/components/VendorLogo";
import TrustScoreIcon from "@/components/TrustScoreIcon";
import BreadcrumbList from "@/components/BreadcrumbList";
import { getBreadcrumbs } from "@/data/breadcrumbs";
import { getVendorStats } from "@/data/vendor-stats";
import { getTrustScore } from "@/lib/trust-score";
import { JsonLd, vendorOrganization } from "@/components/JsonLd";
import VendorCoaList from "@/components/VendorCoaList";

export const dynamic = "force-static";
export const dynamicParams = true;
export const revalidate = 86400;

export async function generateStaticParams() {
  return (vendors as Array<{ slug: string }>).map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vendor = vendors.find((v) => v.slug === slug);
  if (!vendor) return {};
  const vendorSlug = vendor.slug;
  return {
    title: `${vendor.name} | UK Supplier Review`,
    description: `${vendor.name}: UK research peptide supplier rated ★${vendor.rating}/5. See verified pricing, purity testing and stock levels compared on ViralPeps.`,
    alternates: {
      canonical: `https://www.viralpeps.co.uk/vendors/${vendor.slug}`,
    },
  };
}

function TruckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function FlaskIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6v5l4 8H5l4-8V3z" /><line x1="9" y1="3" x2="15" y2="3" />
    </svg>
  );
}

function BoxIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  );
}

function LightningIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b" stroke="#f59e0b" strokeWidth="1">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default async function VendorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vendor = vendors.find((v) => v.slug === slug);
  if (!vendor) notFound();

  // TrustScore breakdown for this supplier
  const trust = getTrustScore(vendor.name);

  // Compounds this vendor sells — every compound where this vendor is a source.
  // Per-size/per-variant records (compareSlug) and this vendor's own exclusives
  // each render as their own card so the card count matches what the supplier
  // actually lists.
  const vendorCompounds = compounds.filter((c) =>
    c.sources.some((s) => s.vendor === vendor.name)
  );

  const minPrice = Math.min(
    ...vendorCompounds.flatMap((c) =>
      c.sources
        .filter((s) => s.vendor === vendor.name)
        .map((s) => parseFloat(s.price.replace(/[£$€,]/g, "")) || Infinity)
    )
  );

  // Build a lookup: master comparison slug -> that compound (for compareSlug links)
  const compoundBySlug: Record<string, any> = {};
  compounds.forEach((c) => { compoundBySlug[c.slug] = c; });

  // Resolve the real destination for a catalog entry's "Compare" link.
  // The link target must be a compound page that actually exists, otherwise we
  // omit the link (renders as plain text) to avoid internal 404s.
  const resolveCompareHref = (c: any): string | null => {
    const candidate = (c as any)?.compareSlug || c?.slug;
    if (candidate && compoundBySlug[candidate]) return `/compounds/${candidate}`;
    if (c?.slug && compoundBySlug[c.slug]) return `/compounds/${c.slug}`;
    return null;
  };
  const hasFreeShipping = vendor.shipping?.some((s) => s.toLowerCase().includes("free"));
  const hasLabTested = !!vendor.labTested;
  const hasNextDay = vendor.highlights?.some((h) => h.toLowerCase().includes("dispatch") || h.toLowerCase().includes("shipping"));
  const hasUkBased = vendor.country === "UK" || vendor.highlights?.some((h) => h.toLowerCase().includes("uk-based"));
  const hasDiscreet = vendor.highlights?.some((h) => h.toLowerCase().includes("discreet"));

  // Dynamic vendor stats (compound count, categories)
  const vendorStats = getVendorStats(vendor.name);

  // Build feature tags with icons
  const featureTags: { label: string; icon: React.ReactNode; color: string }[] = [];
  if (hasNextDay) featureTags.push({ label: "Next Day Delivery", icon: <TruckIcon />, color: "border-blue-300 text-blue-200" });
  if (hasUkBased) featureTags.push({ label: "UK Based", icon: <CheckCircleIcon />, color: "border-emerald-500/50 text-emerald-300" });
  if (hasLabTested) featureTags.push({ label: "Lab Tested", icon: <FlaskIcon />, color: "border-purple-400/50 text-purple-300" });
  if (hasDiscreet) featureTags.push({ label: "Discreet", icon: <BoxIcon />, color: "border-amber-400/50 text-amber-300" });
  if (hasFreeShipping) featureTags.push({ label: "FREE UK Delivery", icon: <TagIcon />, color: "border-emerald-500/50 text-emerald-300" });

  return (
    <div className="min-h-screen bg-white">
      <HeaderNav />
      
      {/* BreadcrumbList schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.viralpeps.co.uk/" },
          { "@type": "ListItem", position: 2, name: "Suppliers", item: "https://www.viralpeps.co.uk/vendors" },
          { "@type": "ListItem", position: 3, name: vendor.name, item: `https://www.viralpeps.co.uk/vendors/${vendor.slug}` },
        ],
      })}} />

      {/* Vendor Organization (AggregateRating omitted — no real reviewCount in data) */}
      <JsonLd data={vendorOrganization({ name: vendor.name, slug: vendor.slug, website: vendor.website, description: vendor.description })} />

      {/* Review — ViralPeps' TrustScore assessment of this supplier.
          Only emitted where a TrustScore exists. No aggregateRating / reviewCount:
          there is a single reviewer and no user-submitted reviews, so a star
          rating would not be honest. */}
      {trust.score > 0 && (
        <JsonLd
          data={{
            "@type": "Review",
            itemReviewed: {
              "@type": "Organization",
              name: vendor.name,
              url: `https://www.viralpeps.co.uk/vendors/${vendor.slug}`,
              ...(vendor.website ? { sameAs: [vendor.website] } : {}),
            },
            author: {
              "@type": "Person",
              name: "ViralPeps",
              url: "https://www.viralpeps.co.uk/trust-score",
            },
            publisher: {
              "@type": "Organization",
              name: "ViralPeps",
              url: "https://www.viralpeps.co.uk",
            },
            reviewRating: {
              "@type": "Rating",
              ratingValue: trust.score,
              bestRating: 100,
              worstRating: 0,
            },
            reviewBody: `${vendor.name} scores ${trust.score}/100 on the ViralPeps TrustScore — a method-backed rating of how transparent and verifiable the supplier is, built from automated site checks, domain verification and audited business identity. TrustScore is not for sale.`,
            positiveNotes: {
              "@type": "ItemList",
              itemListElement: trust.ticks.map((t, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: t,
              })),
            },
            url: `https://www.viralpeps.co.uk/vendors/${vendor.slug}`,
            datePublished: (vendor as { _autoChecks?: { checkedAt?: string } })._autoChecks?.checkedAt
              ? (vendor as { _autoChecks?: { checkedAt?: string } })._autoChecks!.checkedAt!.slice(0, 10)
              : "2026-12-01",
          }}
        />
      )}

      {/* BREADCRUMB — data-driven via config map */}
      <BreadcrumbList items={getBreadcrumbs("vendors", vendor.name)} />

      {/* HERO SECTION */}
      <div className="bg-gradient-to-br from-[#0b1a2e] via-[#1a2d4a] to-[#0b1a2e]">

        <div className="max-w-[76rem] mx-auto px-4 pb-8">
          {/* SUPPLIER CARD - dark hero card */}
          <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 md:p-8 shadow-xl">
            {/* TrustScore banner — prominent, above the name */}
            <a
              href="/trust-score"
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-indigo-500/25 via-violet-600/20 to-indigo-500/25 ring-1 ring-inset ring-indigo-400/60 rounded-xl px-5 py-3 mb-6 shadow-lg hover:ring-indigo-300/70 transition-colors"
            >
              <div className="flex items-center gap-3.5">
                {/* EXACT widget shield icon (fixed branding) */}
                <svg width="38" height="38" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                  <defs>
                    <linearGradient id="tsgBanner" x1="0" y1="0" x2="48" y2="48">
                      <stop stopColor="#2563eb" /><stop offset="0.5" stopColor="#6366f1" /><stop offset="1" stopColor="#7c3aed" />
                    </linearGradient>
                  </defs>
                  <path d="M24 2l18 7v13c0 11-8 20-18 24C14 42 6 33 6 22V9l18-7z" fill="url(#tsgBanner)" />
                  <path d="M19 24l3.5 3.5L29 21" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <div className="flex items-baseline gap-1 text-white leading-none">
                    <span className="text-3xl sm:text-4xl font-extrabold">{trust.score}</span>
                    <span className="text-base text-slate-300 font-semibold">/ {trust.max}</span>
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-slate-300 uppercase tracking-wider mt-1 font-semibold">
                    Independent TrustScore
                  </div>
                </div>
                <div className="hidden md:block h-10 w-px bg-slate-400/20"></div>
                <div className="flex flex-wrap gap-1.5 md:max-w-[340px]">
                  {trust.ticks.map((t) => (
                    <span key={t} className="inline-flex items-center gap-1 text-[11px] text-emerald-300 bg-emerald-500/10 border border-emerald-400/30 rounded-full px-2.5 py-1 font-semibold">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="shrink-0 text-xs sm:text-sm font-bold text-slate-200 underline underline-offset-2 decoration-indigo-400">
                How is this scored? →
              </div>
            </a>

            <div className="flex flex-col md:flex-row items-start gap-6">
              {/* Supplier Logo - white rounded container */}
              <div className="w-36 h-28 md:w-52 md:h-32 rounded-2xl flex items-center justify-center flex-shrink-0 overflow-hidden bg-white shadow-lg px-3">
                <VendorLogo slug={vendor.slug} name={vendor.name} size="md" />
              </div>

              <div className="flex-1 min-w-0">
                {/* Supplier type tag */}
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 border border-emerald-500/40 rounded-full px-3 py-0.5 mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  UK PEPTIDE SUPPLIER
                </div>

                {/* Website unavailable label — shown when the site is dead/unreachable */}
                {(vendor as { _autoChecks?: { live?: boolean; dead?: boolean } })._autoChecks?.live === false && (
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-rose-200 border border-rose-400/50 bg-rose-500/10 rounded-full px-2.5 py-0.5 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                    WEBSITE UNAVAILABLE
                  </div>
                )}

                {/* Supplier name + verified check */}
                <div className="flex items-center gap-2 mb-2">
                  <h1 className="text-2xl md:text-3xl font-bold text-white">{vendor.name}</h1>
                  {vendor.verified && (
                    <svg width="22" height="22" viewBox="0 0 48 48" fill="none">
                      <circle cx="24" cy="24" r="22" fill="#f59e0b" />
                      <path d="M14 24l7 7 13-13" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>

                {/* Stats row */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-slate-300 mb-3">
                  <span className="flex items-center gap-1" title="ViralPeps TrustScore — independent, never for sale">
                    <TrustScoreIcon className="w-4 h-4" />
                    <span className="text-slate-100 font-bold">{trust.score}<span className="text-slate-400 font-normal">/100 TrustScore</span></span>
                  </span>
                  <span className="flex items-center gap-1">
                    <BoxIcon />
                    <span>{vendorCompounds.length} products</span>
                  </span>
                  {vendor.founded && <span>Since {vendor.founded}</span>}
                  <span className="text-emerald-400 font-semibold text-base">From £{minPrice.toFixed(2)}</span>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-300 leading-relaxed mb-4 max-w-2xl">{vendor.description}</p>

                {/* Feature tags with icons */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {featureTags.map((tag) => (
                    <span
                      key={tag.label}
                      className={`inline-flex items-center gap-1.5 text-xs font-medium bg-white/5 backdrop-blur-sm border rounded-full px-3 py-1.5 ${tag.color}`}
                    >
                      {tag.icon}
                      {tag.label}
                    </span>
                  ))}
                  {/* Always show some default tags if none matched */}
                  {featureTags.length === 0 && (
                    <>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium border-blue-300 text-blue-200 bg-white/5 backdrop-blur-sm border rounded-full px-3 py-1.5">
                        <TruckIcon /> UK Dispatch
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium border-emerald-500/50 text-emerald-300 bg-white/5 backdrop-blur-sm border rounded-full px-3 py-1.5">
                        <CheckCircleIcon /> UK Based
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium border-amber-400/50 text-amber-300 bg-white/5 backdrop-blur-sm border rounded-full px-3 py-1.5">
                        <ShieldIcon /> Verified
                      </span>
                    </>
                  )}
                </div>

                {/* CTA Button - ViralPeps blue */}
                {/* Routes through /go/{vendorSlug} so the outbound site-visit click is tracked */}
                <Link
                  href={`/go/${vendor.slug}`}
                  target="_blank"
                  rel="noopener nofollow"
                  prefetch={false}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40"
                >
                  <LightningIcon />
                  Visit {vendor.name}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* INFO STRIP */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-700/60">
              {[
                { label: "Shipping", value: vendor.shipping?.join(", ") || "N/A" },
                { label: "Payment", value: vendor.payment?.join(", ") || "N/A" },
                { label: "Categories", value: vendorStats.categories.slice(0, 3).join(", ") + (vendorStats.categories.length > 3 ? ` +${vendorStats.categories.length - 3} more` : "") || "N/A" },
                { label: "Last Tested", value: vendor.lastTested || "N/A" },
              ].map((info) => (
                <div key={info.label} className="bg-white/5 rounded-xl p-3 border border-slate-700/30">
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-0.5 font-semibold">{info.label}</p>
                  <p className="text-xs font-medium text-slate-200">{info.value}</p>
                </div>
              ))}
            </div>

            {/* Prices note */}
            <div className="mt-4 text-center">
              <p className="text-xs text-slate-500">
                Prices last updated: daily
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* PRODUCTS LIST SECTION — Card layout */}
      <div className="max-w-[76rem] mx-auto px-4 pb-12">
        {/* TrustScore strip above the products */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 border border-indigo-400/50 rounded-xl px-4 py-3 mb-4 mt-6 shadow-md">
          <div className="flex items-center gap-2.5">
            <svg width="26" height="26" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="tsgStrip" x1="0" y1="0" x2="48" y2="48">
                  <stop stopColor="#ffffff" stopOpacity="0.3" /><stop offset="0.5" stopColor="#ffffff" stopOpacity="0.5" /><stop offset="1" stopColor="#ffffff" stopOpacity="0.7" />
                </linearGradient>
              </defs>
              <path d="M24 2l18 7v13c0 11-8 20-18 24C14 42 6 33 6 22V9l18-7z" fill="url(#tsgStrip)" />
              <path d="M19 24l3.5 3.5L29 21" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-2xl font-extrabold text-white leading-none">{trust.score}/<span className="text-base">{trust.max}</span></span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {trust.ticks.map((t) => (
              <span key={t} className="inline-flex items-center gap-1 text-[11px] text-white bg-white/15 border border-white/30 rounded-full px-2 py-0.5 font-bold">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {t}
              </span>
            ))}
          </div>
          <span className="text-xs text-white/80">TrustScore verified on <a href="/trust-score" className="text-white font-bold underline underline-offset-2">viralpeps</a></span>
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-4">{vendor.name} Products</h2>
        <div className="space-y-3 md:space-y-4">
          {vendorCompounds.map((c) => {
            const source = c.sources.find((s) => s.vendor === vendor.name);
            const price = source ? parseFloat(source.price.replace(/[£$€,]/g, "")) : 0;
            const options = (source as any)?.options as { size: string; price: string }[] | undefined;
            const variantCount = options?.length || 0;

            return (
              <div
                key={c.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col">
                  {/* Top row: Image + Info */}
                  <div className="flex flex-row items-center gap-2.5 p-3 pb-1 md:p-4 md:pb-1.5">
                    <div className="w-[70px] h-[70px] md:w-[90px] md:h-[90px] rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden bg-indigo-50 border border-indigo-100">
                      <ProductImage vendorSlug={vendor.slug} compoundSlug={c.slug} compoundName={c.name} sourceImageUrl={String((source as any)?.image || '') || undefined} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                        <h3 className="font-semibold text-slate-900 text-base md:text-lg">{c.name}</h3>
                        {variantCount > 0 && (
                          <span className="text-xs font-medium bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full border border-slate-200">
                            {variantCount} {variantCount === 1 ? "size" : "sizes"}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
                        <span className="bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-medium">{(c.category || "").replace(/-/g, " ")}</span>
                        {source?.inStock !== false && (
                          <span className="flex items-center gap-1 text-green-600 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                            In Stock
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Variant pills */}
                  {options && options.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 px-3 md:px-4 pb-1">
                      {options.map((opt) => (
                        <span key={opt.size} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md border border-blue-200 font-medium">
                          {opt.size} — {opt.price}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Bottom row: Price + Actions */}
                  <div className="flex flex-row items-center justify-between px-3 pb-3 md:px-4 md:pb-4 pt-2 border-t border-slate-100">
                    <div className="text-lg md:text-2xl font-bold text-emerald-600">{source?.price}</div>
                    <div className="flex items-center gap-2">
                      {(() => {
                        const href = resolveCompareHref(c);
                        const count = (c as any)?.compareSlug
                          ? compoundBySlug[(c as any).compareSlug]?.sources?.length || c.sources.length
                          : c.sources.length;
                        const label = `Compare ${count} suppliers →`;
                        return href ? (
                          <Link
                            href={href}
                            className="text-xs sm:text-sm font-medium text-blue-600 hover:text-blue-700 underline underline-offset-2 whitespace-nowrap"
                          >
                            {label}
                          </Link>
                        ) : (
                          <span className="text-xs sm:text-sm font-medium text-slate-400 whitespace-nowrap">
                            {label}
                          </span>
                        );
                      })()}
                      <a
                        href={`/go/${slug}/${c.slug}`}
                        target="_blank"
                        rel="noopener nofollow"
                        className="px-3.5 py-1.5 sm:px-4 sm:py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold rounded-lg transition-colors shadow-sm whitespace-nowrap"
                      >
                        View Deal →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* COMPARE FIRST SECTION */}
      <div className="max-w-[76rem] mx-auto px-4 pb-4">
        <div className="bg-gradient-to-br from-[#0b1a2e] via-[#1a2d4a] to-[#0b1a2e] rounded-2xl p-6 md:p-8 shadow-lg relative overflow-hidden">
          {/* Dot pattern background */}
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          <div className="relative z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-green-400 border border-green-500/40 rounded-full px-3 py-0.5 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
              SAVE MORE
            </div>
            {/* Headline */}
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Don't buy yet — compare first.</h3>
            {/* Description */}
            <p className="text-sm text-slate-300 mb-5 max-w-xl">
              See how <strong className="text-white">{vendor.name}</strong> stacks up against every other UK supplier on price.
            </p>
            {/* CTA Button */}
            <Link
              href="/compounds"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-500 text-white text-sm font-bold rounded-full transition-all shadow-lg shadow-green-600/25 hover:shadow-green-500/40"
            >
              Browse all peptides
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* SHIPPING CARD */}
      <div className="max-w-[76rem] mx-auto px-4 pb-12">
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 md:p-6">
            {/* Header */}
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              </div>
              <span className="text-xs font-bold text-green-700 uppercase tracking-wider">SHIPPING</span>
            </div>

            {/* Shipping Info Rows */}
            <div className="space-y-3">
              {(() => {
                const freeShipping = vendor.shipping?.find((s: string) => s.toLowerCase().includes("free"));
                const threshold = freeShipping
                  ? freeShipping.match(/over\s*£?(\d+)/i)?.[1] || null
                  : null;
                const hasFree = !!freeShipping;
                return (<>
                  <div className="flex items-center justify-between py-2 border-b border-slate-100">
                    <span className="text-sm text-slate-600">Cost</span>
                    <span className="text-sm font-bold text-green-600">{hasFree ? "FREE" : vendor.shipping?.[0] || "Varies"}</span>
                  </div>
                  {hasFree && (
                    <div className="flex items-center justify-between py-2 border-b border-slate-100">
                      <span className="text-sm text-slate-600">Free delivery</span>
                      <span className="text-sm font-bold text-green-600">{threshold ? `Over £${threshold}` : "Yes"}</span>
                    </div>
                  )}
                  {/* Delivery time */}
                  {(() => {
                    const hasNextDay = vendor.highlights?.some((h: string) => h.toLowerCase().includes("dispatch") || h.toLowerCase().includes("delivery"));
                    return (
                      <div className="flex items-center justify-between py-2 border-b border-slate-100">
                        <span className="text-sm text-slate-600">Delivery time</span>
                        <span className="text-sm font-bold text-slate-800">{hasNextDay ? "Next day" : "1-3 business days"}</span>
                      </div>
                    );
                  })()}
                  {/* International shipping */}
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-slate-600">International</span>
                    <span className="text-sm font-bold text-slate-800">{vendor.shipping?.some((s: string) => s.toLowerCase().includes("international")) ? "Yes" : "We dispatch to the UK only."}</span>
                  </div>
                  {/* COA library */}
                  {vendor.coaUrl && (
                    <div className="flex items-center justify-between py-2 border-t border-slate-100">
                      <span className="text-sm text-slate-600">COA</span>
                      <a
                        href={vendor.coaUrl}
                        target="_blank"
                        rel="noopener"
                        className="text-sm font-bold text-blue-600 hover:text-blue-500 underline underline-offset-2"
                      >
                        View certificates →
                      </a>
                    </div>
                  )}
                </>);
              })()}
            </div>
          </div>
        </div>
      </div>

      {/* PER-PRODUCT COAs saved by the supplier */}
      <VendorCoaList vendorSlug={vendor.slug} />

      {/* TRUSTSCORE EXPLANATION */}
      <div className="max-w-[76rem] mx-auto px-4 pb-12">
        <div className="bg-gradient-to-br from-[#0b1a2e] via-[#1a2d4a] to-[#0b1a2e] rounded-2xl p-6 md:p-8 shadow-lg relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              {/* EXACT shield icon (fixed branding) */}
              <svg width="34" height="34" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                <defs>
                  <linearGradient id="tsExpl" x1="0" y1="0" x2="48" y2="48">
                    <stop stopColor="#2563eb" /><stop offset="0.5" stopColor="#6366f1" /><stop offset="1" stopColor="#7c3aed" />
                  </linearGradient>
                </defs>
                <path d="M24 2l18 7v13c0 11-8 20-18 24C14 42 6 33 6 22V9l18-7z" fill="url(#tsExpl)" />
                <path d="M19 24l3.5 3.5L29 21" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h2 className="text-xl md:text-2xl font-bold text-white">How {vendor.name}'s TrustScore works</h2>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-5 max-w-3xl">
              TrustScore rates every UK supplier out of <strong className="text-white">100</strong> from publicly verifiable signals. It is fully independent and <strong className="text-white">never for sale</strong> — no supplier can pay to change their score.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Compliance */}
              <div className="bg-white/5 border border-slate-700/50 rounded-xl p-4">
                <div className="text-[11px] text-slate-400 uppercase tracking-wider mb-1.5 font-semibold">Compliance · up to 55</div>
                <ul className="space-y-1.5 text-sm text-slate-200">
                  <li className="flex items-center gap-2"><CheckIcon /> Lab-tested (COA on site)</li>
                  <li className="flex items-center gap-2"><CheckIcon /> Independent reviews</li>
                  <li className="flex items-center gap-2"><CheckIcon /> Checkable contact</li>
                  <li className="flex items-center gap-2"><CheckIcon /> Tracked shipping</li>
                  <li className="flex items-center gap-2"><CheckIcon /> RUO compliant</li>
                </ul>
              </div>
              {/* Domain */}
              <div className="bg-white/5 border border-slate-700/50 rounded-xl p-4">
                <div className="text-[11px] text-slate-400 uppercase tracking-wider mb-1.5 font-semibold">Domain · up to 20</div>
                <p className="text-sm text-slate-200">Ownership verification is an important trust factor. Domain verified sites carry our TrustScore logo with a live score.</p>
              </div>
              {/* Entity */}
              <div className="bg-white/5 border border-slate-700/50 rounded-xl p-4">
                <div className="text-[11px] text-slate-400 uppercase tracking-wider mb-1.5 font-semibold">Verified entity · up to 25</div>
                <p className="text-sm text-slate-200">Confirmed on recertification — a registered business taking card or bank payment is the strongest trust signal.</p>
              </div>
            </div>
            <p className="mt-5 text-xs text-slate-400">
              Read the full published methodology on the{" "}
              <a href="/trust-score" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">TrustScore methodology page</a>.
            </p>
          </div>
        </div>
      </div>

      <HoneypotLink />
      <Footer />
    </div>
  );
}
