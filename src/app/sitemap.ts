import { MetadataRoute } from "next";
import compounds from "@/data/compounds.json";
import vendors from "@/data/vendors.json";
import { guides } from "@/data/research";
import { comparisons } from "@/data/compare";
import { isReleased } from "@/data/compare-rollout";
import { allSpokeSlugs, SILOS } from "@/data/silos";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://viralpeps.co.uk";

  const staticPages = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "daily" as const, priority: 1.0 },
    { url: `${baseUrl}/compounds`, lastModified: new Date(), changeFrequency: "daily" as const, priority: 0.9 },
    { url: `${baseUrl}/vendors`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/tools`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${baseUrl}/research`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/compare`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/vendors/register`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${baseUrl}/wholesale`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${baseUrl}/wholesale-retatrutide`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/wholesale-tirzepatide`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${baseUrl}/wholesale-ghk-cu`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${baseUrl}/wholesale-bpc-157`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${baseUrl}/wholesale-tb-500`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${baseUrl}/wholesale-ipamorelin`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${baseUrl}/wholesale-tesamorelin`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${baseUrl}/wholesale-glow`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${baseUrl}/wholesale-klow`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${baseUrl}/faq`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${baseUrl}/news`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.5 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: 0.3 },
    { url: `${baseUrl}/disclaimer`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: 0.3 },
  ];

  const compoundPages = compounds
    .filter((c: any) => !c.compareSlug)
    .map((c) => ({
    url: `${baseUrl}/compounds/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const vendorPages = vendors.map((v) => ({
    url: `${baseUrl}/vendors/${v.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const researchPages = guides.map((g) => ({
    url: `${baseUrl}/research/${g.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Released /compare/<pair> pages (progressive rollout — see compare-rollout.ts)
  const comparePairPages = comparisons
    .filter((c) => isReleased(c.slug))
    .map((c) => ({
      url: `${baseUrl}/compare/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  // Compound silo spokes (compound-guides) — weekly price content.
  // Driven by the SILOS registry so every live silo is listed automatically.
  const compoundGuidePages = allSpokeSlugs().map((slug) => ({
    url: `${baseUrl}/compound-guides/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Compound-guides hub index — only listed while at least one silo is live.
  const compoundGuideHub = SILOS.length
    ? [
        {
          url: `${baseUrl}/compound-guides`,
          lastModified: new Date(),
          changeFrequency: "weekly" as const,
          priority: 0.8,
        },
      ]
    : [];

  return [
    ...staticPages,
    ...compoundPages,
    ...vendorPages,
    ...researchPages,
    ...comparePairPages,
    ...compoundGuideHub,
    ...compoundGuidePages,
  ];
}
