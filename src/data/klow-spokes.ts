/**
 * KLOW silo spokes — content for /compound-guides/[slug].
 *
 * Each spoke targets a distinct keyword and has its own SERP intent.
 * NO canonicals between spokes.
 * Prices are NEVER hardcoded here — the page renders them live from
 * src/data/klow-silo.ts, which reads compounds.json.
 *
 * Internal links use inline markdown: [text](/path)
 *
 * KLOW is a FOUR-peptide research blend — GHK-Cu, BPC-157, TB-500 and KPV —
 * supplied in a single vial. Every spoke keeps that framing explicit so a
 * reader never mistakes a blend listing for a single-peptide one.
 */

export interface SpokeSection {
  title: string;
  body: string;
  table?: { header: string[]; rows: string[][] };
  list?: string[];
}

export interface SpokeFaq {
  question: string;
  answer: string;
}

export interface SpokeSource {
  label: string;
  url: string;
}

export interface Spoke {
  slug: string;
  /** <title> — under 70 chars, no brand suffix, contains focus keyword. */
  title: string;
  /** Meta description — 155-160 chars, contains the exact keyword. */
  description: string;
  /** H1 — the keyword phrase used naturally. */
  h1: string;
  focusKeyword: string;
  /** Intro paragraphs; paragraph 1 contains the focus keyword verbatim. */
  intro: string[];
  sections: SpokeSection[];
  faq: SpokeFaq[];
  sources: SpokeSource[];
  /** Which live table to render. */
  tableMode: "price" | "perMg" | "trust" | "full";
  tableHeading: string;
  /** How many rows (0 = all). */
  rowLimit: number;
}

export const spokesBase: Spoke[] = [
  /* ─────────────────────────── 1 ─────────────────────────── */
  {
    slug: "where-to-buy-klow-uk",
    title: "Where to Buy KLOW UK: Verified Blend Suppliers 2026",
    description:
      "Where to buy klow uk — live prices on the GHK-Cu, BPC-157, TB-500 and KPV research blend from verified UK suppliers, with per-component COA and stock checks.",
    h1: "Where to Buy KLOW UK",
    focusKeyword: "where to buy klow uk",
    intro: [
      "If you are asking where to buy klow uk the honest answer starts with a definition: KLOW is not a molecule and it is not a single peptide, it is a four-component research blend supplied together in one vial. Most storefronts listing it describe the components in the product title and then publish nothing that shows the four were ever assayed separately, which makes a price comparison between two KLOW listings a comparison of two unverified claims.",
      "This page answers the question with the data we hold. Below is a live table of every UK supplier ViralPeps tracks for the KLOW blend, ordered by price, with pack label, stock status and a link straight to the listing. It is regenerated from our weekly price scrape, so the figures reflect those suppliers' own pages at the most recent check rather than a snapshot from whenever this article was written.",
      "The blend itself is a laboratory combination of four well-studied research peptides. GHK-Cu is a copper-binding tripeptide studied in skin remodelling and collagen synthesis work; BPC-157 is a pentadecapeptide studied in gastrointestinal and connective-tissue models; TB-500 is a synthetic fragment derived from thymosin beta-4, studied in cell migration and actin regulation; KPV is a tripeptide fragment of alpha-MSH studied in inflammatory-signalling models. Putting them in one vial is a convenience for laboratory work, not a clinical formulation, and nothing here describes a protocol for human use.",
      "Everything on this page is presented for laboratory and educational reference only. KLOW is a research-use-only blend and is not licensed as a medicine in the UK. For the wider price and supplier picture, start with the [**KLOW price comparison hub →**](/compounds/klow).",
    ],
    sections: [
      {
        title: "Where to Buy KLOW UK — What Actually Matters",
        body: "The phrase \"where to buy\" hides the more useful question: which supplier can show the blend was tested as four components? Any site can take a card payment. Very few can produce a batch-linked Certificate of Analysis that names GHK-Cu, BPC-157, TB-500 and KPV separately, with an assay figure for each, and a net-content number that adds up to the mass printed on the label. That single document is the difference between a traceable blend and four names in a product title.\\n\\nWhen we audit UK suppliers for the KLOW listing we look for the same signals every time — a named third-party laboratory on the COA, per-component identity rather than one combined purity percentage, a working contact route, research-use-only labelling throughout, a registered business identity, and a domain the operator genuinely owns and runs. A storefront can be built in a weekend on a throwaway domain and abandoned the following month. A domain confirmed against a real trading business is a materially different proposition, and it is what the TrustScore badge on our vendor pages is there to verify.",
        list: [
          "Per-component COA — GHK-Cu, BPC-157, TB-500 and KPV each named, not one combined figure.",
          "A net-content assay that reconciles against the stated vial mass.",
          "Batch numbers on the COA that match the vial you receive.",
          "A real, working contact method — an email that replies, or a phone number that connects.",
          "Research-use-only labelling throughout, with no marketing of the blend for human use.",
          "Domain ownership confirmed, which is what the TrustScore badge proves.",
        ],
      },
      {
        title: "How We Verify a KLOW Supplier Before Listing Them",
        body: "Every supplier in the table above has been checked against the same checklist. We fetch their homepage and confirm it resolves, scan secondary pages for shipping, contact and compliance language, and look for a Certificate of Analysis either hosted on-site or linked from a testing laboratory. A supplier that carries this through consistently pairs every batch with a third-party COA, so the material you receive traces back to a tested lot. Suppliers that fail the basics — dead domain, no contact route, no compliance language at all — do not make the list.\\n\\nThe process is deliberately conservative. We would rather track fewer suppliers honestly than pad a comparison table with storefronts nobody can verify. If a supplier you know of is missing from the table, that is usually the reason: the verification signals were not there to find, not a deliberate exclusion.\\n\\nWe re-run those checks rather than treating them as a one-off. A supplier who published per-component COAs last quarter and has quietly reverted to a single purity percentage is a different proposition from one who has always published the detail, and our quarterly re-check is what catches that.",
        table: {
          header: ["Signal", "Why it matters for a four-component blend"],
          rows: [
            ["Per-component COA assay", "Proves all four peptides are present in the stated ratio"],
            ["Net-content reconciliation", "The stated mass should match what the lab measured"],
            ["Batch number matching the vial", "Ties your specific unit back to a tested lot"],
            ["Working contact route", "A supplier you can reach can resolve a mislabelled batch"],
            ["Full RUO labelling", "Shows awareness that the blend is not for human use"],
            ["Domain ownership confirmed", "Rules out throwaway storefronts built to disappear"],
          ],
        },
      },
      {
        title: "What Affects the Price You Pay in the UK",
        body: "KLOW pricing in the UK varies widely, and the spread is not random. The first driver is blend mass: most listings are 80 mg co-lyophilised vials, but 25 mg and 160 mg packs also exist, and a headline price cannot be compared across them without dividing by mass. The second driver is the internal ratio. A common 80 mg configuration is roughly 50 mg GHK-Cu with 10 mg each of BPC-157, TB-500 and KPV — which means the bulk of the milligram mass is the cheapest of the four to produce, so the stated total flatters the value of a listing that carries more GHK-Cu and less of the others.\\n\\nThe third driver is format. An 80 mg pen carries a premium over the same supplier's vial, and that premium buys a delivery device, not a different peptide. The fourth is vendor overhead: a supplier running verified UK warehousing, printed per-component COAs and responsive support charges for it, while a bare-bones reseller drop-shipping from overseas does not.\\n\\nStock status matters too. A listing can show a competitive price and be permanently out of stock, which is why we record availability alongside price. When a blend is genuinely held in the UK, delivery is typically a matter of days; when it is shipped in from overseas, quoted delivery often slips and import handling becomes the buyer's problem. Compare on cost per mg of total peptide at a matching stated ratio, and treat an unusually low price as a question rather than a bargain.",
      },
    ],
    faq: [
      {
        question: "Where can I buy KLOW in the UK?",
        answer:
          "KLOW is sold by UK research-chemical suppliers as a four-peptide blend of GHK-Cu, BPC-157, TB-500 and KPV for laboratory use only. ViralPeps compares listings from suppliers whose verification signals — per-component COA, contact route, RUO labelling and domain ownership — we can confirm.",
      },
      {
        question: "Is KLOW legal to buy in the UK?",
        answer:
          "The four components are sold as research chemicals for laboratory and educational use. They are not licensed medicines and are not approved for human use. Buying any research peptide for personal administration falls outside the research-use-only terms suppliers sell under.",
      },
      {
        question: "Why do KLOW prices differ so much between suppliers?",
        answer:
          "Mostly blend mass, ratio and format. An 80 mg vial from one supplier may be 25 mg from another, and a pen costs more than the same supplier's vial. Compare cost per mg of total peptide against a stated ratio rather than the headline price.",
      },
      {
        question: "What should I check before ordering KLOW?",
        answer:
          "Confirm the Certificate of Analysis names all four components separately, that the net content reconciles to the label, that the batch number matches the vial, that the listing states its blend ratio, and that the site carries research-use-only labelling throughout.",
      },
    ],
    sources: [
      { label: "Pickart L. et al. — GHK copper peptide in skin remodelling research", url: "https://pubmed.ncbi.nlm.nih.gov/26236730/" },
      { label: "Sikiric P. et al. — BPC-157 research review", url: "https://pubmed.ncbi.nlm.nih.gov/28368432/" },
      { label: "Goldstein A.L. et al. — Thymosin beta-4 fragment and tissue repair research", url: "https://pubmed.ncbi.nlm.nih.gov/22205647/" },
    ],
    tableMode: "price",
    tableHeading: "KLOW blend prices from UK suppliers — live",
    rowLimit: 10,
  },

  /* ─────────────────────────── 2 ─────────────────────────── */
  {
    slug: "cheapest-klow-uk",
    title: "Cheapest KLOW UK: Lowest Price Per mg in 2026",
    description:
      "Cheapest klow uk — the lowest verified price per mg of total blend mass across UK suppliers, updated weekly from live listings with pack size and stock data.",
    h1: "Cheapest KLOW UK",
    focusKeyword: "cheapest klow uk",
    intro: [
      "Finding the cheapest klow uk listing is harder than sorting a table by price, because KLOW is a four-peptide blend and the vial mass is not comparable across suppliers. A £50 vial holding 80 mg of combined material and a £60 vial holding 25 mg are not the same product at different prices — the first is dramatically better value per milligram. That is why this page ranks by cost per milligram of total blend mass, not by headline price.",
      "Below is the live table, sorted by price per mg, drawn from our weekly scrape of UK supplier listings. Where a supplier states the ratio — for example GHK-Cu 50 mg with 10 mg each of BPC-157, TB-500 and KPV at an 80 mg total — the pack label is recorded verbatim, so you can see whether a low per-mg figure comes from a genuinely larger vial or from a listing that never states its composition at all.",
      "A word on what \"cheapest\" can and cannot tell you. Price per milligram is a fair way to compare raw material cost, but it says nothing about whether the material was tested, whether all four components are present in the stated ratio, or whether the supplier will still be trading next month. In an unregulated market the cheapest listing is frequently the least verified one. Use this page to establish the floor price, then check the supplier against the [**KLOW supplier verification guide →**](/compound-guides/klow-supplier-uk) before ordering.",
      "All figures are for laboratory and educational reference. GHK-Cu, BPC-157, TB-500 and KPV are research chemicals, not licensed medicines. For the full picture across every listing we track, see the [**KLOW comparison hub →**](/compounds/klow).",
    ],
    sections: [
      {
        title: "Why Price Per mg Beats Headline Price for a Blend",
        body: "Headline price answers a question nobody researching a blend is actually asking. What matters is how much total material a pound buys, and then how that material is distributed across the four components. The table below sets out what each metric in the live table above can and cannot tell you.",
        table: {
          header: ["What you are comparing", "What it tells you", "What it hides"],
          rows: [
            ["Headline price", "What the checkout will charge", "Vial mass — a £50 vial may hold a third of a £85 vial"],
            ["Price per mg of blend mass", "Total material per pound spent", "The internal ratio of the four components"],
            ["Price per component", "Material of the peptide you actually need", "Requires the supplier to publish its ratio"],
            ["Price per verified batch", "Cost of material with a traceable COA", "Nothing much — but few suppliers can be scored this way"],
          ],
        },
      },
      {
        title: "What Drives the Price Floor in the UK",
        body: "Four things push a KLOW listing toward the bottom of the market. The first is a large stated mass: an 80 mg vial will always beat a 25 mg vial on £/mg, which is why nearly every listing in the UK settles at 80 mg and the per-mg spread between them narrows to a much smaller band.\\n\\nThe second is ratio. Because GHK-Cu is a tripeptide and cheap to source, a blend weighted heavily toward it will show a lower cost per milligram than one carrying a more balanced share of the longer, more expensive sequences. A listing that reduces its GHK-Cu proportion without changing the total mass is a cheaper product described by the same 80 mg number.\\n\\nThe third is testing depth. A single HPLC purity run on the finished mixture costs a fraction of four separate identity assays plus a net-content confirmation. The suppliers who publish the deeper panel are carrying a cost the supplier with one purity percentage is not, and it shows in the price.\\n\\nThe fourth is format and presence. A pen costs more than the same supplier's vial, and a UK-held stock that ships in days costs more to run than an overseas drop-ship with a quoted three-week window. Those are legitimate differences, and they are the reason the cheapest listing on this page is not automatically the best value.",
      },
      {
        title: "How to Use This Table Without Being Misled",
        body: "Cheapest is a claim about arithmetic, not about quality. Read the list below as the checks that turn a low per-mg number into a decision you can defend.\\n\\nStart with the mass, because everything else depends on it: a listing whose stated mass is unique — 70 mg, 160 mg, or nothing at all — is not a comparably cheaper product, it is a different one. Then read the per-mg cell rather than the price column, and where the per-mg cell is blank, treat that row as unmeasurable rather than as a bargain. The last two checks are the ones people skip: whether the supplier publishes a per-component certificate, and whether the row is actually in stock at the moment you intend to buy. A blank per-mg cell and an out-of-stock row are the two most common ways a \"cheapest KLOW\" list misleads a reader, and both are visible in the table above.",
        list: [
          "Read the pack label before trusting the per-mg figure — check the stated mass is real.",
          "Treat listings with no stated ratio as estimates, not comparisons.",
          "Check the supplier's per-component COA — the cheapest untested vial is not cheap.",
          "Confirm stock status at checkout; prices and availability move weekly.",
          "Re-check before ordering — this table is regenerated from the scrape, not frozen.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the cheapest KLOW in the UK?",
        answer:
          "The table above shows the lowest verified price per mg of total blend mass from the UK suppliers ViralPeps tracks, refreshed weekly. Headline price alone is misleading for a four-peptide blend, so we rank by cost per milligram and record each pack label.",
      },
      {
        question: "Is the cheapest KLOW the best value?",
        answer:
          "Not necessarily. Price per mg tells you how much total material you get for the money, but not whether all four components were assayed or whether the supplier is verifiable. A slightly higher price from a supplier with a per-component COA is usually better value.",
      },
      {
        question: "Why is one KLOW listing so much cheaper than the rest?",
        answer:
          "Usually ratio, mass, testing or location. A vial weighted toward inexpensive GHK-Cu, an untested batch, or an overseas drop-ship will all sit below the floor set by a UK-held, per-component-tested vial. An unusually low price is a question, not a bargain.",
      },
      {
        question: "How often are these prices updated?",
        answer:
          "The underlying listing data is refreshed by our weekly scrape of UK supplier pages. The page renders live from that data, so figures reflect the most recent check rather than the date this article was written.",
      },
    ],
    sources: [
      { label: "Pickart L. et al. — GHK copper peptide in skin remodelling research", url: "https://pubmed.ncbi.nlm.nih.gov/26236730/" },
      { label: "Sikiric P. et al. — BPC-157 research review", url: "https://pubmed.ncbi.nlm.nih.gov/28368432/" },
      { label: "Goldstein A.L. et al. — Thymosin beta-4 fragment and tissue repair research", url: "https://pubmed.ncbi.nlm.nih.gov/22205647/" },
    ],
    tableMode: "perMg",
    tableHeading: "Cheapest KLOW listings — ranked by price per mg",
    rowLimit: 10,
  },

  /* ─────────────────────────── 3 ─────────────────────────── */
  {
    slug: "klow-price-comparison-uk",
    title: "KLOW Price Comparison UK: Every UK Listing Compared",
    description:
      "KLOW price comparison uk — every UK KLOW listing side by side, with stated blend mass, pack format, cost per mg and live stock status from our weekly scrape.",
    h1: "KLOW Price Comparison UK",
    focusKeyword: "klow price comparison uk",
    intro: [
      "This KLOW price comparison uk page exists because KLOW pricing in the UK is unusually hard to read. Every listing carries the same four names, most carry the same 80 mg total, and yet the asking price ranges from the low fifties to well over a hundred pounds for what is described as the same product. The table below puts every listing we track side by side so that range is visible rather than guessed at.",
      "It is generated from the same compounds.json data the [KLOW compound page](/compounds/klow) uses, so the two are never out of step. Where a supplier publishes an options list — a 25 mg pack and an 80 mg pack on the same page, for instance — each option appears as its own row rather than being collapsed into one headline figure. Where a listing states no mass at all, it appears with an empty per-mg cell instead of a fabricated one.",
      "A comparison only works if the reader knows what is being compared. KLOW is a four-peptide research blend of GHK-Cu, BPC-157, TB-500 and KPV, sold as a co-lyophilised powder for laboratory work. The milligram figure on the label is the combined mass of all four, not the mass of any one of them, and the ratio between them is a supplier's choice rather than a standard. Two 80 mg vials are therefore not always the same product.",
      "Everything here is laboratory and educational reference only — KLOW is research-use-only and not a licensed medicine. For supplier vetting rather than price, use the [KLOW supplier guide](/compound-guides/klow-supplier-uk).",
    ],
    sections: [
      {
        title: "How to Read the Comparison Table",
        body: "Four columns do the work. The pack label is what the supplier itself writes — 80mg, 80 mg, 80mg pen, 25 mg — recorded verbatim so you can see how loosely the market describes its own product. The price is the sticker price at the time of the last scrape. The per-mg cell divides that price by the stated mass, and is blank wherever the mass is missing or unreadable. The TrustScore column reflects our own checks on the supplier's site, not on the vial.\\n\\nRead down the pack label column first. The overwhelming majority of UK KLOW listings are 80 mg co-lyophilised vials, which makes that group directly comparable with itself — a genuine advantage, because it is rare for a peptide blend to have a de facto standard pack. Anything at 70 mg, 160 mg or an unstated mass is a different product until the supplier proves otherwise, and should be compared against the 80 mg group only after converting to £/mg.",
        table: {
          header: ["Column", "What it is", "How to use it"],
          rows: [
            ["Pack", "The label as the supplier writes it", "Confirm the stated mass before comparing anything"],
            ["Price", "Sticker price at last scrape", "The spend, not the value"],
            ["Per-mg", "Price ÷ stated total mass", "The only fair cross-listing comparison"],
            ["TrustScore", "Our verification checks on the supplier", "The risk filter, not a price signal"],
          ],
        },
      },
      {
        title: "Why the Same 80 mg Vial Varies So Much in Price",
        body: "At the time of writing the 80 mg group alone spans roughly £44 to £160. Four factors account for almost all of that spread.\\n\\nSourcing is the largest. The four components are sourced separately and then co-lyophilised, and their cost bases differ enormously: GHK-Cu is a tripeptide, BPC-157 is fifteen residues, TB-500 derives from a 43-residue protein, and KPV is a tripeptide fragment. Because GHK-Cu dominates the total mass in the common configuration, the sourcing decision on that one component moves the total price more than anything else in the vial.\\n\\nTesting depth is next. A single HPLC purity percentage on the finished blend is cheap. Four separate identity assays plus a net-content confirmation is several times more expensive per batch. Some suppliers publish the full panel and some publish a single number, and the difference is real money, not marketing.\\n\\nFormat and positioning account for the rest. A pen carries a premium over the same supplier's vial. And some suppliers simply price at a higher tier because a higher number signals something to their audience, with nothing published to distinguish the product from a cheaper listing.",
      },
      {
        title: "What the Table Cannot Tell You",
        body: "A price table measures price. It does not measure whether the GHK-Cu in a given vial is actually 50 mg, whether the KPV is present at all, or whether the batch was tested. Those are COA questions, and the answers live on the supplier's own certificate — which is why the [KLOW supplier guide](/compound-guides/klow-supplier-uk) walks through how to read one.\\n\\nIt also cannot tell you whether a listing is in stock in the warehouse or available on backorder. We record what the site said at the last scrape; a supplier's real fulfilment time is their own claim. And it cannot tell you whether a supplier is about to stop trading. What it can do is put the market in one place, honestly labelled, so the decision you make is about a specific vial at a specific price rather than about a vague impression of what KLOW costs.",
      },
    ],
    faq: [
      {
        question: "How much does KLOW cost in the UK?",
        answer:
          "The live table above gives the current range. Most UK listings are 80 mg co-lyophilised vials and the group has historically spanned the low fifties to well over a hundred pounds, which is roughly £0.65 to £1.80 per mg of total peptide.",
      },
      {
        question: "Why do two 80 mg KLOW listings cost different amounts?",
        answer:
          "Sourcing, testing depth, format and positioning. The common 80 mg configuration is mostly GHK-Cu by mass, which is the cheapest of the four to produce, so the sourcing decision on that component moves the total price more than anything else.",
      },
      {
        question: "Is the cheapest KLOW in the table the best buy?",
        answer:
          "No. The cheapest row is the lowest price for the stated mass, not the best verified product. Cross-check the supplier's per-component COA and its TrustScore before treating any row as good value.",
      },
      {
        question: "Does this table include every UK KLOW supplier?",
        answer:
          "It includes every supplier ViralPeps currently tracks for the compound. Suppliers that failed our basic verification — dead domain, no contact route, no compliance language — are not listed, which is usually why a site you have seen elsewhere does not appear.",
      },
    ],
    sources: [
      { label: "Pickart L. et al. — GHK copper peptide in skin remodelling research", url: "https://pubmed.ncbi.nlm.nih.gov/26236730/" },
      { label: "Sikiric P. et al. — BPC-157 research review", url: "https://pubmed.ncbi.nlm.nih.gov/28368432/" },
      { label: "Goldstein A.L. et al. — Thymosin beta-4 fragment and tissue repair research", url: "https://pubmed.ncbi.nlm.nih.gov/22205647/" },
    ],
    tableMode: "full",
    tableHeading: "KLOW price comparison — every UK listing",
    rowLimit: 0,
  },
];


import { spokesB } from "./klow-spokes-b";

/** All 6 KLOW spokes: 1-3 here, 4-6 in klow-spokes-b.ts. */
export const spokes: Spoke[] = [...spokesBase, ...spokesB];

export function getSpoke(slug: string): Spoke | undefined {
  return spokes.find((s) => s.slug === slug);
}
