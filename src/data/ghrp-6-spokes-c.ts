import type { Spoke } from "./ghrp-6-spokes-types";

export const spokesC: Spoke[] = [
  /* ─────────────────────────── 5 ─────────────────────────── */
  {
    slug: "ghrp-6-uk-supplier",
    title: "GHRP-6 UK Supplier: How to Vetting-Check Before You Buy",
    description:
      "GHRP-6 uk supplier checks — how to verify a vendor's COA, vial mass, trust signals and labelling before ordering, with live TrustScore-ranked UK suppliers.",
    h1: "GHRP-6 UK Supplier",
    focusKeyword: "GHRP-6 uk supplier",
    intro: [
      "Every GHRP-6 uk supplier looks the same from the outside, and that is the problem. A clean storefront can be a real registered business with batch-tested stock or a template bought last week and abandoned next month, and the product page reads identically in both cases. What separates them is not presentation but evidence — a Certificate of Analysis, a contact route that answers, and a domain the operator actually owns.",
      "This page is the vetting checklist we run on a GHRP-6 supplier before they appear in our data, and the table below ranks the suppliers we track by TrustScore, our composite verification signal. Suppliers who could not evidence the basics are not listed at all.",
      "GHRP-6 — growth hormone releasing peptide-6 — is a synthetic hexapeptide ghrelin-receptor agonist sold as a research chemical for laboratory and educational use. It is not a licensed medicine and is not approved for human use; the research-use-only terms suppliers sell under exclude personal administration.",
      "For the wider market, the [**GHRP-6 comparison hub →**](/compounds/ghrp-6) aggregates every listing we track, and the [full price comparison →](/compound-guides/ghrp-6-price-comparison-uk) puts the tracked suppliers side by side.",
    ],
    sections: [
      {
        title: "The Six Checks We Run on a GHRP-6 UK Supplier",
        body: "We run the same six checks on every supplier, cheap or expensive. First, the domain: does it resolve, is it owned by the operator rather than a throwaway subdomain, and does the business identity appear on the site or in the company register. Second, the contact route: is there a working email or phone number, and does it answer. Third, the COA: is there a batch-linked Certificate of Analysis, and does it name a third-party laboratory.\n\nFourth, the vial labelling: is the mass stated in milligrams on the product page, consistent between title and image, and does it match the COA. Fifth, the compliance language: does the site carry research-use-only labelling throughout, not just in the footer. Sixth, stock honesty: is the \"in stock\" status real, or is every product permanently available on pre-order.\n\nA supplier who fails any of the first three is excluded from the table outright. Failures on the last three cost them points in the TrustScore — they are not disqualifying, but the score reflects them.",
        list: [
          "Domain resolves and is owned by the operator — check the company register.",
          "A contact route that works: email replies, phone connects.",
          "Batch-linked third-party COA with a named laboratory.",
          "Vial mass in mg on the product page, matching the COA.",
          "Research-use-only labelling throughout the catalogue.",
          "Stock status that reflects real availability, not a permanent badge.",
        ],
      },
      {
        title: "Why the COA Is the Only Document That Counts",
        body: "The Certificate of Analysis is the only piece of documentation that can answer whether a vial contains what it claims. A certificate is only worth reading if it is batch-linked: it names the lot, the laboratory, the test method and the result. An undated PDF with \"99% purity\" typed onto a letterhead tells you nothing about the vial in your hand — and that is exactly why we weight COA coverage so heavily in the TrustScore.\n\nWe look for two things on a certificate: an HPLC purity figure and a mass-spec identity confirmation. HPLC gives you a purity percentage — how much of the sample is the intact peptide. Mass spec gives you identity — confirmation that the peak is GHRP-6 and not a related analogue. A supplier who publishes both, per batch, against the same lot number printed on the vial, is the one worth buying from.\n\nIf the supplier's COA does not carry a lot number, ask for one that does. A supplier who can supply it for the current batch is doing the job. One who cannot, or who offers a certificate dated months ago for a batch long sold out, is asking you to take their word for it.",
        table: {
          header: ["COA field", "What it proves", "What it does not"],
          rows: [
            ["Lot number", "Ties the certificate to your specific vial", "Whether the vial is genuine (COAs can be copied)"],
            ["HPLC purity", "Percentage of sample that is intact peptide", "The identity of the peptide"],
            ["Mass spec", "Confirms the peak is GHRP-6", "Purity percentage"],
            ["Named laboratory", "A third party produced the result", "Whether that lab is reputable"],
          ],
        },
      },
      {
        title: "How the TrustScore Ranks GHRP-6 Suppliers",
        body: "Each supplier in the table carries a TrustScore out of 100. It is a composite of the checks above: a live domain adds points, a working contact route adds more, batch-linked COAs add the largest single block, and research-use-only labelling and honest stock status round it out. It is not a price signal — it is a verification signal.\n\nA useful way to read the table is to find the cheapest row with a high score. Cheap and high-scoring is a genuine bargain. Expensive and high-scoring is a premium you can justify. Cheap and unscored is a question mark, and expensive and unscored is a supplier with no proof behind the price. The score is deliberately granular rather than pass/fail, so you can see the difference between a supplier who is missing one signal and one who is missing four.",
      },
      {
        title: "What a Supplier Cannot Fix After You Have Paid",
        body: "Most of what we check is information the supplier could have published and chose not to. That distinction matters when you are deciding whether to give a supplier a chance: a missing COA, an unanswered contact form and a vague stock badge are all things an honest supplier would fix the moment you asked. A supplier who will not is telling you that the evidence was never there.\n\nThe one thing that cannot be fixed after payment is a mislabelled or wrong batch. Once the money has changed hands and the vial is in transit, the only protection you have is the lot number on the confirmation email and the certificate you saw before paying. If both exist and match, a bad batch is traceable and the supplier has to answer for it. If neither exists, you have no recourse at all — which is why we treat the COA and the lot number as the single most important part of the supplier check.",
        table: {
          header: ["Signal", "Fixable after you pay?", "Why it matters"],
          rows: [
            ["Missing COA", "Yes — but only if the supplier wants to", "The document that ties the vial to a tested lot"],
            ["No contact reply", "Sometimes", "A reachable supplier is the only recourse you have"],
            ["Vague stock badge", "Not relevant", "Tells you whether the listing is real or pre-order"],
            ["Wrong or mislabelled batch", "No — irrecoverable", "The one failure you cannot detect or undo after paying"],
          ],
        },
      },
    ],
    faq: [
      {
        question: "How do I know a GHRP-6 supplier is legitimate?",
        answer:
          "Check six things: a live domain the operator owns, a working contact route, batch-linked third-party COAs, stated vial mass in mg, research-use-only labelling throughout, and stock status that reflects reality. Our TrustScore ranks suppliers on those signals.",
      },
      {
        question: "What is a batch-linked GHRP-6 COA?",
        answer:
          "A Certificate of Analysis that names the lot number, the testing laboratory and the result — usually HPLC purity and a mass-spec identity confirmation — so that the certificate on the supplier's site can be matched to the lot printed on the vial you receive.",
      },
      {
        question: "Why does the COA need a named laboratory?",
        answer:
          "Because a purity figure printed on a supplier's own letterhead is a claim, not a test. A certificate produced by a named third party is one the supplier cannot simply write themselves, and it can be checked against that lab's record.",
      },
      {
        question: "Is a high TrustScore the same as a good GHRP-6 price?",
        answer:
          "No. TrustScore measures verification — domain, contact, COA, labelling, stock — not value. Read the cheapest row with a high score for value; the score alone tells you who can evidence what they sell.",
      },
    ],
    sources: [
      { label: "Bowers C.Y. et al. — GHRP-6 and GH secretagogue receptor research", url: "https://pubmed.ncbi.nlm.nih.gov/9849822/" },
      { label: "Camanni F. et al. — Growth hormone-releasing peptides and GHS-R1a", url: "https://pubmed.ncbi.nlm.nih.gov/9729468/" },
      { label: "Deghenghi R. et al. — GHRP-6 and hexarelin: structure-activity review", url: "https://pubmed.ncbi.nlm.nih.gov/7588239/" },
    ],
    tableMode: "trust",
    tableHeading: "GHRP-6 UK suppliers ranked by TrustScore — live",
    rowLimit: 10,
  },

  /* ─────────────────────────── 6 ─────────────────────────── */
  {
    slug: "best-ghrp-6-peptide",
    title: "Best GHRP-6 Peptide UK: Ranked by TrustScore",
    description:
      "Best GHRP-6 peptide uk — ranked by independent TrustScore and price per mg, with the COA and vial-mass checks that separate a good vial from a cheap listing.",
    h1: "Best GHRP-6 Peptide",
    focusKeyword: "best GHRP-6 peptide",
    intro: [
      "The best GHRP-6 peptide is not the most expensive one and it is not the cheapest one — it is the one whose vial you can trace to a tested batch and whose supplier can be checked before you pay. That is the whole basis of this ranking. We sort UK GHRP-6 suppliers by TrustScore, our composite of domain, contact, COA, vial-mass and labelling signals, and then by cost per milligram so the value sits alongside the verification.",
      "The table below is the ranked result, rebuilt from our weekly scrape. Each row carries the supplier, the pack label, the price, the cost per mg and the TrustScore. It is the short list we would start from if we were buying GHRP-6 for a laboratory ourselves.",
      "GHRP-6 — growth hormone releasing peptide-6, a synthetic hexapeptide ghrelin-receptor agonist — is a research chemical sold for laboratory and educational use. It is not a licensed medicine and is not approved for human use, and nothing here recommends human administration.",
      "For the full market rather than the ranked list, the [**GHRP-6 comparison hub →**](/compounds/ghrp-6) aggregates every listing we track, and the [supplier vetting guide →](/compound-guides/ghrp-6-uk-supplier) explains the scoring in detail.",
    ],
    sections: [
      {
        title: "What Makes a GHRP-6 Peptide the Best One",
        body: "Three things separate a good GHRP-6 vial from a bad one. The first is traceability: a batch-linked COA that names the lot, the laboratory and an HPLC purity figure. The second is labelling: the vial mass in milligrams stated on the product page and matching the certificate — a 5mg vial labelled 10mg is a 5mg vial you paid 10mg for. The third is supplier reliability: a live domain the operator owns, a contact route that answers, and stock status that reflects reality.\n\nNone of those are about the chemistry of GHRP-6 itself — the compound is a well-characterised hexapeptide and the reference material is consistent across legitimate suppliers. What varies is whether the supplier can prove that the vial you receive contains what it claims. Our ranking is built entirely on that.\n\nThe TrustScore out of 100 is a composite: a live domain contributes, a working contact route contributes, batch-linked COAs contribute the largest block, and research-use-only labelling and honest stock status round it out. A supplier scoring in the 70s is doing the job. A supplier below 50 is missing significant evidence.",
        list: [
          "Batch-linked third-party COA with an HPLC purity figure.",
          "Vial mass in mg stated on the product page and matching the COA.",
          "Live domain owned by the operator, checked against the company register.",
          "A contact route that answers a question within a working day.",
          "Research-use-only labelling throughout the catalogue.",
          "Stock status that reflects real availability at the last check.",
        ],
      },
      {
        title: "Best GHRP-6 Peptide by Price Per mg, Not by Headline Price",
        body: "Once you have restricted to suppliers who pass the verification checks, cost per milligram decides the rest. It is the vial price divided by the stated vial mass, and it is the only figure that can be compared across suppliers who stock different pack sizes. A 5mg vial at £13.95 works out at £2.79/mg; a 10mg vial at £20.95 works out at £2.10/mg — the larger pack is 25% cheaper per milligram, which is the opposite of what the headline prices suggest.\n\nWe do not estimate the mass where a supplier does not state it. Rows with an unreadable mg label are excluded from the per-mg ranking rather than given an assumed denominator, because a confident wrong number is worse than a missing one. For the standalone value view, the [cheapest GHRP-6 UK guide →](/compound-guides/cheapest-ghrp-6-uk) sorts the market purely on cost per milligram.\n\nShipping is the last adjustment. A flat courier fee on a single-vial order can outweigh a lower per-mg price, so check the supplier's delivery charge before comparing final totals — the per-mg figure here is pure material cost.",
        table: {
          header: ["Pack", "Example price", "Cost per mg"],
          rows: [
            ["5mg vial", "£13.95", "£2.79/mg"],
            ["10mg vial", "£20.95", "£2.10/mg"],
            ["Two 5mg vials", "£27.90", "£2.79/mg"],
          ],
        },
      },
      {
        title: "The Mistakes That Make a Cheap GHRP-6 Vial Expensive",
        body: "The most common mistake is buying on headline price alone — sorting a list of suppliers by sticker price puts a 5mg vial above a 10mg one and picks the worse deal every time. The second is trusting a COA that is not batch-linked: a generic \"99% purity\" certificate for a lot number that does not match the vial is not evidence of anything. The third is treating a permanent \"in stock\" badge as real availability; on a research-chemical storefront it often means nothing.\n\nThe cost of getting it wrong is not the price of the vial. It is the cost of running work on material of unknown identity and purity, which is unrecoverable — there is no re-run that undoes an experiment on an unknown compound. That asymmetry is why we weight verification above price in this ranking, and why a supplier with a high TrustScore and a mid-range price beats a cheap listing with no evidence behind it. Buy where the evidence is, then optimise the per-mg figure within the sellers who can prove it.",
      },
      {
        title: "Choosing Between Two Well-Verified Suppliers",
        body: "Once you have narrowed to suppliers who can evidence their stock, the decision is genuinely small. If two suppliers both publish batch-linked COAs and both hold UK stock, the tie-breakers in order are: cost per mg, then delivery lead time, then shipping cost on the pack size you are buying, then whether they stock the vial size you want. The TrustScore difference between two well-run suppliers is usually a handful of points and is not worth paying a large premium for.\n\nWhere a well-verified supplier is materially more expensive, the honest answer is that you are paying for something real — usually UK-held stock and printed batch documentation — but only you can decide whether that premium is worth it for your work. For routine procurement of a well-characterised research reagent, the cheapest verified option is usually the right call. For a study where batch consistency matters, the supplier you have used before and whose lot you can match is worth more than the saving.\n\nWhat is not a tie-breaker is presentation. A prettier storefront, a longer list of testimonials or a bigger range of unrelated peptides tells you nothing about whether the vial you buy contains 5mg of GHRP-6. Every supplier in this table has already passed the checks that matter; between them, the numbers decide.",
        list: [
          "Cost per mg at the pack size you are actually buying.",
          "Delivery lead time and whether stock is held in the UK.",
          "Shipping cost, which can outweigh a per-mg saving on a single vial.",
          "Batch consistency with any lot you have used before.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the best GHRP-6 peptide?",
        answer:
          "The one whose supplier can evidence it. We rank UK suppliers by TrustScore — domain, contact route, batch-linked COA, vial mass and RUO labelling — and then by cost per mg, so the top rows are the best-verified, best-value listings we track.",
      },
      {
        question: "Which GHRP-6 is best value?",
        answer:
          "Among suppliers who pass verification, the 10mg vial usually beats the 5mg one on cost per milligram. The live table sorts by TrustScore first and cost per mg second, so a well-verified, well-priced listing sits at the top.",
      },
      {
        question: "How is the GHRP-6 ranking calculated?",
        answer:
          "TrustScore out of 100 is a composite of verification signals: live domain, working contact route, batch-linked third-party COA, stated vial mass, research-use-only labelling and honest stock status. Price per mg is calculated separately and shown alongside, not folded into the score.",
      },
      {
        question: "Is the best GHRP-6 peptide for human use?",
        answer:
          "No. GHRP-6 is a research chemical sold for laboratory and educational purposes. It is not a licensed medicine, is not approved for human use, and the research-use-only terms suppliers sell under exclude personal administration.",
      },
    ],
    sources: [
      { label: "Bowers C.Y. et al. — GHRP-6 and GH secretagogue receptor research", url: "https://pubmed.ncbi.nlm.nih.gov/9849822/" },
      { label: "Camanni F. et al. — Growth hormone-releasing peptides and GHS-R1a", url: "https://pubmed.ncbi.nlm.nih.gov/9729468/" },
      { label: "Deghenghi R. et al. — GHRP-6 and hexarelin: structure-activity review", url: "https://pubmed.ncbi.nlm.nih.gov/7588239/" },
    ],
    tableMode: "trust",
    tableHeading: "Best GHRP-6 peptide — ranked by TrustScore and price",
    rowLimit: 10,
  },
];
