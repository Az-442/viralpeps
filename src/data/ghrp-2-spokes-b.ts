import type { Spoke } from "./ghrp-2-spokes-types";

export const spokesB: Spoke[] = [
  /* ─────────────────────────── 3 ─────────────────────────── */
  {
    slug: "ghrp-2-price-comparison-uk",
    title: "GHRP-2 Price Comparison UK: Full 2026 Market Table",
    description:
      "GHRP-2 price comparison uk — every UK supplier we track side by side, with vial mass, price per mg, stock status and TrustScore in one live comparison table.",
    h1: "GHRP-2 Price Comparison UK",
    focusKeyword: "GHRP-2 price comparison uk",
    intro: [
      "A GHRP-2 price comparison uk researchers can actually use has to normalise for vial mass, and almost none do. Put a dozen UK suppliers side by side and you will see £8, £15, £24.99, £29.99 and £45 for what the product titles all describe as \"GHRP-2\" — but a £24.99 listing may be a 10mg vial while a £29.99 listing is a 5mg one, which makes the cheaper headline the more expensive material. This page does the normalisation rather than leaving it to the reader.",
      "Below is the full comparison table: every UK supplier ViralPeps tracks for GHRP-2, with the pack label recorded verbatim, unit price, cost per milligram, stock status and, where we hold one, a TrustScore. It is regenerated from our weekly scrape, so it reflects the suppliers' own listing pages at the most recent crawl.",
      "GHRP-2 — pralmorelin — is a synthetic hexapeptide growth-hormone secretagogue studied as a GHS-R1a (ghrelin receptor) agonist in pituitary cell and GH-release research models. Everything on this page is presented for laboratory and educational reference. It is not a licensed medicine in the UK and nothing here describes human use.",
      "If you want the narrative version rather than the table, the [**GHRP-2 comparison hub →**](/compounds/ghrp-2) covers the market structure, and the [**cheapest GHRP-2 UK guide →**](/compound-guides/cheapest-ghrp-2-uk) ranks by rate alone.",
    ],
    sections: [
      {
        title: "GHRP-2 Price Comparison UK — Reading the Table",
        body: "The table has five columns that matter. Unit price is the supplier's headline number and is the least useful on its own. Vial mass is taken verbatim from the product page — \"5mg\", \"10mg\", \"15mg\" — and where a supplier states none, the row is marked accordingly. Price per mg divides the first by the second and is the only column that allows a fair comparison across suppliers. Stock status is recorded at crawl time, because a competitive rate on an out-of-stock vial is not a rate you can buy. TrustScore, where present, is our independent supplier verification score and is unrelated to price.\n\nSorting by unit price and sorting by price per mg produce materially different league tables in this market, which is the single most useful thing this page demonstrates. A supplier sitting at the top of the unit-price sort is frequently mid-table on rate once mass is accounted for, and vice versa.",
        table: {
          header: ["Column", "Source", "How to use it"],
          rows: [
            ["Unit price", "Supplier listing", "Headline only — never compare across suppliers on this"],
            ["Vial mass", "Recorded verbatim", "Needed to normalise; blank means the supplier did not state it"],
            ["Price per mg", "Computed", "The fair comparison; sort the market on this"],
            ["Stock status", "Crawl time", "An out-of-stock rate is not a purchasable price"],
            ["TrustScore", "Our verification", "Independent of price — measures supplier signals"],
          ],
        },
      },
      {
        title: "The Shape of the UK GHRP-2 Market",
        body: "The UK market for GHRP-2 is broad and shallow. Broad because more than thirty listings exist across the suppliers we track; shallow because most suppliers carry a single 5mg and a single 10mg vial, so the market is a long list of near-identical product shapes at very different prices. There is no clinical brand to anchor pricing, and no manufacturer licensing that would standardise pack sizes.\n\nThe practical consequence is that price per mg clusters rather than distributes evenly. The cheapest listings sit around the £1.50–£2.00 per mg band for 10mg vials; a large middle sits between £2.00 and £3.00; and a tail above £3.00 covers bundled vials, small 5mg packs from premium-positioned suppliers, and listings that appear to price on scarcity. Rows that state no mass at all cannot enter the ranking.\n\nNotably, size does not predict price discipline. Several of the best-known names sit in the middle of the rate table rather than the bottom, and a few small operators undercut them — sometimes legitimately, sometimes because there is no assay behind the vial. That is why this page carries TrustScore beside price rather than ranking on price alone.",
      },
      {
        title: "What the Price Does Not Tell You",
        body: "Two suppliers at the same per-mg rate are not interchangeable. One may hold batch-linked third-party COAs with an HPLC purity figure for every lot; the other may publish a single undated certificate and a \"99% pure\" banner. One may hold UK stock and dispatch in a day; the other may drop-ship from overseas with a two-week estimate that routinely slips. Neither difference is visible in a price column, and both change the real cost of the material.\n\nThere is also a provenance question that price cannot settle at all. Identical-looking vials can contain material from entirely different synthesis runs, and without a batch number tying the vial to a tested lot you have no way to know which. This is why a comparison table is a starting point rather than a verdict: use it to find the value band, then verify the supplier against the checks in the [**GHRP-2 supplier guide →**](/compound-guides/ghrp-2-uk-supplier) before committing.\n\nThe most defensible reading of any GHRP-2 price comparison is: here is what the market charges, here is what normalising changes, and here is what none of these rows can prove. That third part is where the risk sits, and no table resolves it for you.",
        list: [
          "Batch-linked COA coverage differs between suppliers at identical prices.",
          "UK-held stock versus overseas drop-ship changes delivery by more than a week.",
          "Purity figures are not comparable unless both are HPLC from a named lab.",
          "Packaging and bundling inflate the rate without changing the material.",
        ],
      },
    ],
    faq: [
      {
        question: "How do you compare GHRP-2 prices across UK suppliers?",
        answer:
          "By dividing each listing's price by its stated vial mass in milligrams. Headline prices are misleading because 5mg and 10mg vials are sold side by side at similar figures. The table on this page carries both the unit price and the computed rate.",
      },
      {
        question: "What is a fair price per mg for GHRP-2 in the UK?",
        answer:
          "For 10mg vials the cheapest UK listings sit around £1.50–£2.00 per mg, with a broad middle band at £2.00–£3.00. Prices above £3.00 per mg usually reflect bundling, small pack sizes or premium positioning rather than better material.",
      },
      {
        question: "Does the comparison include TrustScore?",
        answer:
          "Yes, where we hold one. TrustScore measures supplier verification signals — domain ownership, contact route, COA coverage, compliance labelling — and is independent of price. A low price and a high TrustScore together are the combination worth having.",
      },
      {
        question: "Why are some listings missing a mass figure?",
        answer:
          "Because some UK storefronts label vials with a product code rather than a milligram figure. Those rows cannot be normalised and are marked accordingly. A supplier who will not state the vial mass has not given you enough to compare it fairly.",
      },
    ],
    sources: [
      { label: "Bowers C.Y. et al. — GHRP-2 and GH secretagogue receptor research", url: "https://pubmed.ncbi.nlm.nih.gov/9849822/" },
      { label: "Camanni F. et al. — Growth hormone-releasing peptides and GHS-R1a", url: "https://pubmed.ncbi.nlm.nih.gov/9729468/" },
      { label: "Deghenghi R. et al. — Hexarelin and GHRP analogues: structure-activity review", url: "https://pubmed.ncbi.nlm.nih.gov/7588239/" },
    ],
    tableMode: "full",
    tableHeading: "Full GHRP-2 price comparison — every UK supplier we track",
    rowLimit: 0,
  },

  /* ─────────────────────────── 4 ─────────────────────────── */
  {
    slug: "buy-ghrp-2-online-uk",
    title: "Buy GHRP-2 Online UK: Ordering & Delivery 2026",
    description:
      "Buy GHRP-2 online uk — how ordering works at UK research vendors, payment methods, dispatch times, packaging and the checks to run before you pay for a vial.",
    h1: "Buy GHRP-2 Online UK",
    focusKeyword: "buy GHRP-2 online uk",
    intro: [
      "To buy GHRP-2 online uk buyers deal with a market that has no licensing, no pharmacy counter and no clinical brand to anchor expectations. GHRP-2 is a research chemical sold by independent UK suppliers, and the ordering experience varies from a polished checkout with same-day dispatch to a bare storefront that takes a bank transfer and replies to email within three days. Knowing which one you are dealing with before you pay is the whole task.",
      "This page covers the practical side of buying: how UK research vendors take payment, what dispatch and delivery usually look like, how vials arrive, and which checks should happen before a card leaves your hands. It sits alongside the live price table, so you can match the ordering process to the supplier's rate rather than picking on price alone.",
      "GHRP-2 — pralmorelin — is a synthetic hexapeptide GHS-R1a agonist supplied as a lyophilised powder for laboratory and educational use. It is not a licensed medicine in the UK. Everything here describes buying a research chemical, not obtaining a treatment.",
      "For the market overview, see the [**GHRP-2 comparison hub →**](/compounds/ghrp-2); for the verification checks, the [**supplier guide →**](/compound-guides/ghrp-2-uk-supplier).",
    ],
    sections: [
      {
        title: "Buy GHRP-2 Online UK — How Ordering Actually Works",
        body: "UK research-chemical suppliers generally fall into three operational models. The first holds UK stock and dispatches from a warehouse within a day or two of payment; these are the ones whose quoted delivery times tend to hold. The second holds minimal stock and re-orders from a manufacturer per sale, so a listing that looks in-stock may take a week before it ships. The third drop-ships from overseas, and here the quoted delivery window is optimistic more often than it is not.\n\nThe model matters because GHRP-2 is a lyophilised powder that is stable at ambient temperatures for a period, but a parcel sitting in customs for three weeks is a different proposition from a next-day UK despatch. If the supplier does not state where stock is held, ask before ordering. A supplier who cannot answer that question in one sentence is telling you something.\n\nPayment is the second operational difference. Most UK vendors take card through a standard processor, some take bank transfer, and a small number take cryptocurrency. Bank transfer offers no chargeback route; a card payment does. On a market with no licensing and no regulator, that asymmetry is worth weighing rather than dismissing.",
        table: {
          header: ["Operational model", "Typical dispatch", "Delivery reality"],
          rows: [
            ["UK-held stock", "1–2 days", "Quoted windows usually hold"],
            ["Re-order per sale", "Up to a week", "Listing may look in-stock before it is"],
            ["Overseas drop-ship", "Variable", "Customs delay is the buyer's problem"],
          ],
        },
      },
      {
        title: "Payment, Delivery and What Arrives",
        body: "A GHRP-2 order typically arrives as a small glass vial containing lyophilised powder, sealed with a rubber stopper and crimped aluminium cap. Some suppliers include a diluent (bacteriostatic water), some do not, and bundles add swabs and a case. Check what is in the pack before comparing landed prices, because a vial that requires a separately-purchased diluent is not the price shown.\n\nPackaging is deliberately discreet at most UK vendors, and none describe the contents clinically. Delivery is usually by tracked courier, with next-day and 48-hour options on UK-held stock. If tracking is not provided as standard, that is worth noting — a supplier who cannot tell you where the parcel is cannot resolve a lost shipment either.\n\nReturns are where the market diverges most from ordinary retail. Research chemicals are typically sold as non-returnable once opened, and most vendors refuse returns on cold-chain or ambient-sensitive items entirely. That is a defensible policy for a lab reagent, but it means the decision to buy is final in a way a normal online purchase is not. Get the batch number and COA before ordering, not after something looks wrong.",
        list: [
          "Confirm whether diluent is included — it changes the landed cost.",
          "Check tracking is standard, not an upsell.",
          "Ask for the batch number in advance; a supplier who will not give one is a signal.",
          "Read the returns policy before paying — research chemicals are usually non-returnable.",
          "Prefer card payment over bank transfer where both are offered, for the chargeback route.",
        ],
      },
      {
        title: "Checks Before You Pay",
        body: "Run four checks before ordering. First, resolve the domain and confirm it is a registered business rather than a storefront on a throwaway name — our TrustScore badge verifies domain ownership for exactly this reason. Second, locate the Certificate of Analysis and confirm it is batch-linked with an HPLC purity figure from a named laboratory. Third, confirm the vial mass in milligrams appears consistently in the title, the description and the COA. Fourth, find a contact route that works — an email address that is not a form, or a phone number that connects.\n\nThese checks take ten minutes and eliminate the majority of storefronts that fail the basics. They do not guarantee the material is sound, because no pre-purchase check can; what they do is separate operators who are trying to run a verifiable business from ones who are not.\n\nFinally, re-check the supplier rather than trusting a past impression. A vendor who was publishing batch COAs last quarter may not be now, and a listing that was in stock when you last looked may be a pre-order today. The [**best GHRP-2 peptide ranking →**](/compound-guides/best-ghrp-2-peptide) folds these signals into a single order if you want the short version.",
      },
    ],
    faq: [
      {
        question: "Can I buy GHRP-2 online in the UK?",
        answer:
          "Yes — GHRP-2 is sold online by UK research-chemical suppliers as a lyophilised powder for laboratory use. There is no licensed retail channel, so the market is independent suppliers, and verification before purchase matters more than in a regulated category.",
      },
      {
        question: "How does a GHRP-2 vial arrive?",
        answer:
          "As a small glass vial of lyophilised powder, stoppered and crimped, usually shipped discreetly by tracked courier. Some suppliers include bacteriostatic water as a diluent and some do not, which changes the landed cost — check the pack contents before comparing prices.",
      },
      {
        question: "Is card payment safer than bank transfer for research peptides?",
        answer:
          "Generally yes, because a card payment gives a chargeback route that a bank transfer does not. In an unlicensed market with no regulator to appeal to, that asymmetry is worth weighing. Some UK vendors offer both; prefer card where possible.",
      },
      {
        question: "What checks should I run before paying a UK peptide supplier?",
        answer:
          "Confirm the domain is owned by a registered business, that the Certificate of Analysis is batch-linked with an HPLC purity figure from a named lab, that the vial mass in mg is stated consistently, and that a contact route works. Ten minutes of checks eliminates most failing storefronts.",
      },
    ],
    sources: [
      { label: "Bowers C.Y. et al. — GHRP-2 and GH secretagogue receptor research", url: "https://pubmed.ncbi.nlm.nih.gov/9849822/" },
      { label: "Camanni F. et al. — Growth hormone-releasing peptides and GHS-R1a", url: "https://pubmed.ncbi.nlm.nih.gov/9729468/" },
      { label: "Deghenghi R. et al. — Hexarelin and GHRP analogues: structure-activity review", url: "https://pubmed.ncbi.nlm.nih.gov/7588239/" },
    ],
    tableMode: "price",
    tableHeading: "GHRP-2 listings from trackable UK suppliers — live",
    rowLimit: 8,
  },
];
