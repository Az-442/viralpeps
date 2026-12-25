import type { Spoke } from "./ghrp-6-spokes-types";

export const spokesB: Spoke[] = [
  /* ─────────────────────────── 3 ─────────────────────────── */
  {
    slug: "ghrp-6-price-comparison-uk",
    title: "GHRP-6 Price Comparison UK: Every Supplier in One Table",
    description:
      "GHRP-6 price comparison uk — every UK supplier we track side by side, with vial mass, cost per mg, stock status and TrustScore, rebuilt weekly from live data.",
    h1: "GHRP-6 Price Comparison UK",
    focusKeyword: "GHRP-6 price comparison uk",
    intro: [
      "A GHRP-6 price comparison uk table is only useful if it compares like with like. Most comparison pages list a column of headline prices from shops that label their vials differently, so the reader is comparing a 5mg vial against a 10mg vial and calling the cheaper one the winner. This one separates the two: mass, price, and cost per milligram appear as distinct columns, and the per-mg figure is the one that decides the ranking.",
      "The table below covers every UK supplier ViralPeps tracks for GHRP-6, rebuilt from our weekly scrape. Each row is one purchasable pack — a supplier offering 5mg and 10mg vials contributes two rows — with stock status at the last crawl and the supplier's TrustScore where we have verified one. Prices are read live from supplier data rather than typed in, so a repriced listing shows up on the next crawl.",
      "GHRP-6 is a research peptide — growth hormone releasing peptide-6, a hexapeptide ghrelin-receptor agonist used as a laboratory reference for GH-release signalling — and this comparison exists for research procurement only. Nothing here is a recommendation for human use.",
      "For the ranked-by-value view rather than the full market, see the [**cheapest GHRP-6 UK guide →**](/compound-guides/cheapest-ghrp-6-uk), and for background on the compound itself the [**GHRP-6 comparison hub →**](/compounds/ghrp-6).",
    ],
    sections: [
      {
        title: "What the GHRP-6 Price Comparison Table Shows",
        body: "Four columns carry the whole comparison. The supplier and pack label tell you who is selling what mass. The price is the figure on their product page at the last crawl. The cost-per-mg column is that price divided by the stated vial mass, which is the only number that can be compared across suppliers without adjusting for pack size. The stock column is whether the listing was purchasable when we last checked.\n\nA fifth piece of context sits behind the table: the TrustScore. It is not a price signal, it is a verification signal — it rolls up whether the supplier's domain is live, whether a contact route works, whether batch-linked COAs are published and whether the catalogue is properly labelled research-use-only. A cheap row with a high TrustScore is a real bargain; a cheap row with no score is a question mark.\n\nWe deliberately do not collapse the table into a single \"best\" pick. The cheapest valid option depends on the pack size a lab needs and whether they will pay a flat courier fee on a single vial, and those are buyer-side facts we do not have.",
        table: {
          header: ["Column", "What it means"],
          rows: [
            ["Pack label", "Vial mass in mg as the supplier writes it — the denominator for per-mg"],
            ["Price", "Headline price at the last scrape, before shipping"],
            ["Cost per mg", "Price ÷ vial mass — the only cross-supplier comparison"],
            ["Stock", "Purchasable at last check, versus pre-order or out of stock"],
            ["TrustScore", "Verification signal: live domain, COA, contact, RUO labelling"],
          ],
        },
      },
      {
        title: "Why the Same GHRP-6 Vial Costs £8 in One Shop and £49 in Another",
        body: "The UK GHRP-6 market splits into three tiers. At the bottom, small 5mg vials from low-overhead resellers, typically £8–£16, often with no published COA and a contact form that does not reply. In the middle, established suppliers with 5mg and 10mg options, batch-linked testing and a real support address, roughly £13–£25. At the top, a handful of sellers pricing a 5mg vial near £50, usually on the strength of branding or a testing claim the others do not make.\n\nThe 6x spread is not a pricing error. It reflects real differences in what the supplier is paying for — third-party testing, UK-held stock, printed batch documentation, support — and real differences in what they can prove. The £49 vial is not automatically better than the £14 one, and the £8 one is not automatically a scam. The point of the table is to make those differences visible so the choice is made on evidence.\n\nWhat the comparison cannot do is test the contents of a specific vial. Only the Certificate of Analysis for that batch does that, and only if the lot number on the certificate matches the lot number on the vial. Treat the table as a shortlist and the COA as the decision.",
      },
      {
        title: "How Often the GHRP-6 Price Data Is Rebuilt",
        body: "The scrape runs weekly against each supplier's catalogue, re-reads the price and the pack label, and rewrites the rows. Rows that vanish — the supplier dropped the product or the page 404s — are removed rather than left showing a stale price. Where a supplier exposes multiple vial sizes as options on one product page, each option is expanded into its own row so the comparison stays per-pack.\n\nStock status is recorded from the same pass. A row that reads out of stock was out of stock when we last looked, which is not the same as out of stock now — but it is far more useful than the permanent \"in stock\" badge most storefronts display regardless of reality.",
      },
      {
        title: "Reading the Table: Three Comparisons Worth Making",
        body: "The first comparison is the obvious one: same pack size, lowest cost per mg. This tells you which supplier is cheapest for the unit you are actually buying. It is the only safe way to use the table, because comparing a 5mg row against a 10mg row without the per-mg column is meaningless.\n\nThe second comparison is between pack sizes within one supplier. Many suppliers price their 10mg vial disproportionately cheaply, which makes the larger pack the better value per milligram. Where that discount is large enough, it can beat a cheaper-looking 5mg listing from a different supplier — and the per-mg column makes that visible immediately.\n\nThe third comparison is verification against price within the same row set. A row can be the cheapest per mg and carry no TrustScore at all. Read the two columns together: the cheapest row that also carries a decent score is the one to buy. Rows that are simultaneously cheap and unscored are the ones to interrogate first, because a supplier who cannot evidence a COA is not in a position to justify a low price either.\n\nWhat the table deliberately does not do is recommend. It presents the columns; the shortlist is yours to draw from them.",
        table: {
          header: ["Comparison", "What to look for", "What it tells you"],
          rows: [
            ["Same pack, lowest per mg", "Lowest cost per mg row at a given vial mass", "Cheapest supplier for the unit you are buying"],
            ["Pack sizes within a supplier", "Per-mg gap between 5mg and 10mg rows", "Whether the larger vial is genuinely better value"],
            ["Price against TrustScore", "Cheap rows carrying no score", "Which cheap listings need extra scrutiny"],
          ],
        },
      },
    ],
    faq: [
      {
        question: "How many UK suppliers sell GHRP-6?",
        answer:
          "More than two dozen, and the number changes as storefronts open and close. The live table on this page lists every supplier ViralPeps currently tracks, with a separate row for each vial size offered.",
      },
      {
        question: "Why is the cost per mg different from the listed price?",
        answer:
          "Cost per mg is the price divided by the vial mass in milligrams. A 5mg vial and a 10mg vial at different headline prices are not comparable until both are normalised to a per-mg figure.",
      },
      {
        question: "Does the GHRP-6 comparison include shipping costs?",
        answer:
          "No. The prices shown are the supplier's product-page price. Flat courier charges and minimum order values can change the landed cost, especially for a single-vial order — check the supplier's delivery page before comparing totals.",
      },
      {
        question: "Is GHRP-6 legal to buy in the UK for research?",
        answer:
          "GHRP-6 is sold by UK suppliers as a research chemical for laboratory and educational use. It is not a licensed medicine and is not approved for human use, and the research-use-only terms suppliers sell under exclude personal administration.",
      },
    ],
    sources: [
      { label: "Bowers C.Y. et al. — GHRP-6 and GH secretagogue receptor research", url: "https://pubmed.ncbi.nlm.nih.gov/9849822/" },
      { label: "Camanni F. et al. — Growth hormone-releasing peptides and GHS-R1a", url: "https://pubmed.ncbi.nlm.nih.gov/9729468/" },
      { label: "Deghenghi R. et al. — GHRP-6 and hexarelin: structure-activity review", url: "https://pubmed.ncbi.nlm.nih.gov/7588239/" },
    ],
    tableMode: "full",
    tableHeading: "Full GHRP-6 price comparison, UK market — live",
    rowLimit: 0,
  },

  /* ─────────────────────────── 4 ─────────────────────────── */
  {
    slug: "buy-ghrp-6-online-uk",
    title: "Buy GHRP-6 Online UK: Ordering, Payment & Delivery",
    description:
      "Buy GHRP-6 online uk — how ordering works with UK research suppliers, the payment methods they accept, delivery times, and what to check before you pay them.",
    h1: "Buy GHRP-6 Online UK",
    focusKeyword: "buy GHRP-6 online uk",
    intro: [
      "When you buy GHRP-6 online uk, the transaction itself is the easy part — card or bank transfer, a confirmation email, a parcel. The part that deserves attention is everything before you click pay: whether the supplier is a real business with a reachable contact, whether the batch you are buying has a COA, and whether the delivery timeline they quote is one they actually hit. This page walks through the ordering process end to end so the decision is informed.",
      "Below is a live table of UK suppliers currently listing GHRP-6, with their price, pack label and stock status at the last check. It is rebuilt from our weekly scrape so the rows reflect the market as it stands rather than as it was when this page was written.",
      "GHRP-6 — growth hormone releasing peptide-6 — is a synthetic hexapeptide ghrelin-receptor agonist sold in the UK as a research chemical for laboratory and educational use. It is not a licensed medicine and is not approved for human use; the research-use-only terms a supplier sells under exclude personal administration entirely.",
      "For the wider market view, the [**GHRP-6 comparison hub →**](/compounds/ghrp-6) aggregates every listing we track, and the [full price comparison →](/compound-guides/ghrp-6-price-comparison-uk) puts the suppliers side by side.",
    ],
    sections: [
      {
        title: "How Ordering GHRP-6 Online Works in the UK",
        body: "A typical UK research-supplier checkout is three steps: choose the vial size from the product page, add a payment method, and confirm a delivery address. Most accept card payments through a mainstream processor; a minority are bank-transfer only, which adds a day and gives you no chargeback protection. A handful take crypto only, which we treat as a red flag for a research-chemical storefront — not because the payment method is illegitimate, but because it is the one route with no recourse if the parcel never arrives.\n\nBefore paying, the check that costs nothing is the contact route. Send the supplier a question — ask for the COA for the current batch — and see whether a human replies. A supplier who answers within a working day and attaches a batch-linked certificate is the one worth buying from. A supplier who never answers has told you something important before you have spent anything.\n\nAfter ordering, the confirmation email should state the batch or lot number. If it does not, request it in writing. That number is what ties the vial in your hand to the certificate you should have seen before paying.",
        list: [
          "Confirm the batch-linked COA exists before paying, not after.",
          "Prefer a supplier who accepts card payments over bank-transfer-only or crypto-only.",
          "Check the delivery lead time they quote, and whether stock is held in the UK.",
          "Keep the lot number from the confirmation email so it matches your vial and its COA.",
          "Read the returns and damages policy — glass vials arrive broken if packing is poor.",
        ],
      },
      {
        title: "Payment Methods and What Each One Protects",
        body: "Card payment through a mainstream processor is the only method that gives you a meaningful dispute route if the product never arrives or arrives materially not as described. That protection is worth more than a few pounds of discount, particularly on a first order with a supplier you have not used before.\n\nBank transfer is common among UK research suppliers because processors are cautious about research-chemical merchants. It is not a red flag on its own, but it is final: once the money leaves there is no chargeback. If you use it, do it with a supplier whose COA and contact route you have already verified.\n\nCrypto-only storefronts are the weakest option. There is no recourse, the identity of the operator is often unverifiable, and the same anonymous payment rails that make it easy for a legitimate seller also make it easy for a storefront that will be gone next month.",
        table: {
          header: ["Method", "Buyer protection", "Watch for"],
          rows: [
            ["Card", "Chargeback available", "Processor-fee margins pushed into the price"],
            ["Bank transfer", "None — final", "Verify the beneficiary name matches the business"],
            ["Crypto only", "None", "Operator identity unverifiable; treat with caution"],
          ],
        },
      },
      {
        title: "Delivery Times and What Arrives",
        body: "UK-held stock usually ships within 24–48 hours and arrives in a few days via a tracked service. Listings that ship from overseas quote longer windows and can stall at import; when that happens the buyer, not the supplier, usually ends up dealing with the paperwork. The difference between a UK-held and an overseas-shipped listing is rarely obvious from the product page — it is in the delivery tab, the terms, or the shipping address on the returns policy.\n\nGHRP-6 arrives as a lyophilised powder in a sealed glass vial, usually with a rubber stopper and crimp cap. Packing quality matters: a vial in a bare jiffy bag is a vial that arrives as glass fragments. If the parcel does arrive damaged, photograph it before opening and check the supplier's damages policy before disposing of anything.",
      },
      {
        title: "The Pre-Purchase Checklist We Would Run Ourselves",
        body: "Before paying for GHRP-6 online, run five checks in order. First, the lot: find the batch or lot number the supplier is currently shipping and ask for the Certificate of Analysis that matches it. Second, the mass: confirm the vial size in milligrams appears consistently in the title, the specification and the image. Third, the contact: send the COA request by email and see whether a person replies within a working day. Fourth, the terms: read the delivery lead time and the damages policy, because both matter more than the marketing. Fifth, payment: use the method with the most recourse available — card where offered.\n\nNone of those five steps takes more than a few minutes, and together they separate the supplier who can evidence the batch from the one who cannot. The cost of skipping them is not the price of the vial; it is the cost of running work on a substance whose identity and purity you cannot confirm.\n\nThe single check we would put first if we could only make one is the email. A supplier who answers a COA request promptly and attaches a batch-linked certificate is doing the job, and that one interaction tells you more than any amount of browsing the storefront would.",
        list: [
          "Ask for the COA matching the lot currently being shipped.",
          "Confirm the vial mass matches across title, specification and image.",
          "Email the COA request and see if a person replies within a working day.",
          "Read the delivery lead time and the damages policy.",
          "Pay by the method with the most recourse — card where accepted.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I buy GHRP-6 online in the UK?",
        answer:
          "Yes. GHRP-6 is sold online by UK research-chemical suppliers as a lyophilised hexapeptide for laboratory and educational use. It is not a licensed medicine and is not approved for human use, so the research-use-only terms exclude personal administration.",
      },
      {
        question: "What payment methods do UK GHRP-6 suppliers accept?",
        answer:
          "Most accept card payments through a mainstream processor, and a minority are bank-transfer only. Card payment is the only method with a chargeback route, so it is the safer option for a first order with an unfamiliar supplier.",
      },
      {
        question: "How long does GHRP-6 delivery take in the UK?",
        answer:
          "UK-held stock typically ships within 24–48 hours and arrives in a few days via a tracked service. Listings shipped from overseas quote longer windows and can be held at import, with the buyer usually handling the paperwork.",
      },
      {
        question: "What should I confirm before paying for GHRP-6?",
        answer:
          "Ask the supplier for the batch-linked Certificate of Analysis for the vial currently in stock, confirm the mass in mg matches the product title, and make sure the lot number appears on your order confirmation so it can be matched to the vial you receive.",
      },
    ],
    sources: [
      { label: "Bowers C.Y. et al. — GHRP-6 and GH secretagogue receptor research", url: "https://pubmed.ncbi.nlm.nih.gov/9849822/" },
      { label: "Camanni F. et al. — Growth hormone-releasing peptides and GHS-R1a", url: "https://pubmed.ncbi.nlm.nih.gov/9729468/" },
      { label: "Deghenghi R. et al. — GHRP-6 and hexarelin: structure-activity review", url: "https://pubmed.ncbi.nlm.nih.gov/7588239/" },
    ],
    tableMode: "price",
    tableHeading: "GHRP-6 listings, buy online from UK suppliers — live",
    rowLimit: 10,
  },
];
