import type { ResearchPageContent } from "./research-content-hmg-price";

// appended by Class C queue day 19 (Adamax) — see class-c-article-queue.md
export const adamaxPriceContent: Record<string, ResearchPageContent> = {
  "adamax-uk-price-guide": {
    slug: "adamax-uk-price-guide",
    compoundSlug: "adamax",
    pullQuote:
      "Ten UK listings, £4.30 to £10.00 per milligram, and not one of them can be compared on quality because the compound has no reference standard to compare against. On Adamax the price tells you the fill size almost perfectly and the documentation almost not at all — which makes the certificate the only thing worth reading.",
    quickInfo: [
      { label: "Compound", value: "Adamax — ~1032 Da adamantyl Semax analogue" },
      { label: "Market", value: "UK, 10 tracked listings across 7 suppliers" },
      { label: "10 mg range", value: "£42.99 to £49.99" },
      { label: "10 mg per mg", value: "£4.30 to £5.00" },
      { label: "5 mg range", value: "£29.95 to £50.00" },
      { label: "5 mg per mg", value: "£5.99 to £10.00" },
      { label: "Full spread", value: "2.3× between cheapest and dearest per mg" },
      { label: "Size effect", value: "~35–45% cheaper per mg at 10 mg than 5 mg" },
      { label: "The COA number to check", value: "1032 (correct) vs 984 (no adamantane cage)" },
      { label: "What to compare", value: "£ per mg, corrected for the 984/1032 identity" },
    ],
    sections: [
      {
        title: "What Price Per mg Means for a Compound With No Reference Standard",
        body:
          "Per-milligram pricing exists to answer one question: what am I paying for a milligram of the peptide. On most compounds that question has a clean answer, because you can check whether the milligram is the peptide you asked for. Adamax breaks that assumption, and the arithmetic has to be read with that in mind from the start.\n\nThe figure itself still works. A vial labelled 10 mg at £49.99 is **£5.00 per mg**; the same supplier's 5 mg vial at £29.95 is **£5.99 per mg**. Dividing price by fill size is trivial and it is the only way to compare a five-milligram vial against a ten-milligram vial, or a ten against a fifty. On Adamax the per-mg figure does something specific and worth naming: it isolates the **fill-size effect** very cleanly, because every UK supplier of this compound is sourcing from the same small pool of manufacturers and the material cost per milligram is essentially the same for all of them.\n\nWhat the per-mg figure cannot do is tell you whether the milligram is adamantyl-modified at all. There is no reference standard for Adamax — no CAS number, no PubChem entry, no published primary characterisation — so a supplier's certificate is written against that supplier's own specification rather than against a registry document. That is unusual on this catalogue and it changes the reading order. Normally price per mg first, certificate second. On Adamax the certificate has to come first, because a cheap listing for the wrong 48-Da-off molecule is not a bargain. The [compound page](/compounds/adamax) carries the live listings; this guide covers what the numbers mean and what to demand behind them.",
      },
      {
        title: "The UK Market in Numbers — Ten Listings, Two Clear Bands",
        body:
          "The UK Adamax catalogue tracked by ViralPeps at the time of writing is ten listings across seven suppliers. Six are 10 mg vials and four are 5 mg, and they sort into two bands almost perfectly.\n\n| Supplier | Fill | Price | Per mg |\n|---|---|---|---|\n| Revexa | 10 mg | £42.99 | £4.30 |\n| Peptides UK 4U | 10 mg | £49.00 | £4.90 |\n| Bluewell Peptides | 10 mg | £49.95 | £5.00 |\n| Kensington Labs UK | 10 mg | £49.99 | £5.00 |\n| VialVerse | 10 mg | £49.99 | £5.00 |\n| Dr P Research | 5 mg | £29.99 | £6.00 |\n| Kensington Labs UK | 5 mg | £29.95 | £5.99 |\n| PeptidesNextDay | 5 mg | £39.00 | £7.80 |\n| Pure Peptides UK | 5 mg | £42.50 | £8.50 |\n| Midshire Labs | 5 mg | £50.00 | £10.00 |\n\n**Three observations follow from that table.** First, the 10 mg band is tight: £42.99 to £49.99, a spread of just 16%. Five suppliers sit within a pound of each other at £49–£50. That is what a market looks like when the raw cost dominates the price — nobody is charging a documentation premium, because there is no documentation market to charge one in.\n\nSecond, the 5 mg band is not tight: £29.95 to £50.00, a 67% spread, and the most expensive 5 mg vial (£50.00) costs more than five of the 10 mg vials. That is a fill-size artefact being sold as a premium. A five-milligram vial contains half the material of a ten and should cost meaningfully less per milligram, not more. Where it does not, the extra is buying convenience, packaging or simply a higher margin.\n\nThird, **Kensington Labs UK sells both sizes**, which makes it the only supplier on this list where you can measure the size effect on a single vendor: £29.95 for 5 mg against £49.99 for 10 mg. Per milligram that is £5.99 down to £5.00, a **17% reduction** for doubling the fill. That is the purest available reading of what the fill-size discount actually is on this compound, uncontaminated by supplier-to-supplier differences.",
      },
      {
        title: "Why the Spread Exists — and Why It Is Narrow Here",
        body:
          "On most compounds on this catalogue the price spread is driven by documentation quality, brand positioning and format. Adamax is different, and understanding why explains the shape of the table above.\n\n**Synthesis cost is comparable across suppliers.** Adamax is a seven-residue backbone with two end-group modifications. That is not a commodity tripeptide and it is not a 39-residue biologic either; it sits in the middle. Any competent manufacturer working from the same specification produces it at broadly the same cost, so the floor price is set by chemistry rather than by marketing.\n\n**There is no documentation ladder to climb.** On a compound with a CAS number and a published characterisation, a supplier can charge more for a lot-matched certificate with mass spec against a reference standard, and buyers can pay for that. Adamax has no reference standard, so there is nothing to be more rigorous *against*. Every certificate is against a private spec. The market has noticed this: the three careful pages reviewed for the companion research guide all state some version of \"no CAS, no PubChem record\", and none of them uses that gap to justify a premium.\n\n**The fill size does most of the work.** Once synthesis cost is fixed, the remaining variable is how much material is in the vial, and the table reflects that directly. The £4.30–£5.00 band is the 10 mg price; the £5.99–£10.00 band is the 5 mg price. Suppliers who price a 5 mg vial at £50 are not selling better Adamax — they are selling a small vial at a ten-milligram price.\n\n**What the narrow spread means for you.** It means price is a weak filter on this compound. On a spread like the 4× range you see on GHK-Cu, a cheap outlier is a genuine warning. Here, a £42.99 listing and a £49.99 listing are close enough that the difference is likely commercial rather than qualitative, and the decision should be made on the certificate. The general background on how supplier markets form is on the [vendors directory](/vendors), which tracks which of these suppliers have documented testing and which do not.",
      },
      {
        title: "The 1032 vs 984 Problem — the Only COA Check That Matters",
        body:
          "This is the field to check before any other field on an Adamax certificate, and it is specific to this compound.\n\n**Two masses circulate under the Adamax name.** The intended product is the adamantyl conjugate at roughly **1032 Da** — monoisotopic ~1031.49, average ~1032.21. The other is **984 Da**: the same acetylated Semax backbone extended with an Ala-Gly dipeptide and **no adamantane cage**. The third-party laboratory Janoshik lists both as separate analysis targets in its own catalogue, describing the 984 Da species explicitly as \"Adamax lacking adamantane moiety.\"\n\n**Why this is not a rounding difference.** The two molecules differ by about 48 Da. One has the lipophilic cage that is the entire point of the compound; the other does not. A vial reading 984 is unmodified acetylated Semax-Ala-Gly — a legitimate research peptide, but not the one advertised, and not the one the Semax-derived pharmacology on a supplier page is describing.\n\n**How to check it.** Look for the reported molecular weight on the certificate and, critically, for a mass-spectrometry trace rather than an HPLC purity figure alone. HPLC purity tells you how much of the main peak there is; it cannot tell you what the main peak is. A certificate reporting a mass near 1032 with a matching formula of C50H69N11O11S is consistent. A certificate reporting a mass near 984 is a different compound. A certificate reporting neither is not a certificate of identity.\n\n**The formula trap that accompanies it.** At least one vendor page reproduces the formula **C54H69N11O11S** alongside a stated mass of 1032.22. C50H69N11O11S computes to 1032.21 and matches; C54H69N11O11S computes to 1080.26 and does not. If a certificate you are handed carries a formula, spend thirty seconds redoing that arithmetic. It is the cheapest fraud check available on this compound, and it is the one check that has already caught a public error. The general method for certificates is in the [COA reading guide](/research/how-to-read-a-coa).",
      },
      {
        title: "How to Read an Adamax Certificate — Five Fields",
        body:
          "A standard peptide COA covers purity, identity, mass and lot. On Adamax the weighting is different from most compounds, and the order below is deliberate.\n\n**1. Molecular weight, with a mass-spec trace.** 1032 is the target; 984 is a different molecule. This field carries more information than any other on the page and should be the first thing you look at. A certificate that reports a mass without the accompanying spectrum is a stated number, not a measurement — the two are not the same document.\n\n**2. Sequence or structure statement.** The backbone is Met-Glu-His-Phe-Pro-Gly-Pro with an acetyl cap and a C-terminal adamantylglycine amide. A certificate that names the compound without describing the modification is relying on the name doing work the name cannot do, because \"Adamax\" has no registry definition.\n\n**3. Purity, but weighted properly.** ≥95% by HPLC is the usual floor and ≥98% is routine. On Adamax this field discriminates less than it does elsewhere, because the failure mode that matters is identity, not purity. A 99% pure vial of the 984 Da species is a 99% pure vial of the wrong thing.\n\n**4. The formula, checked arithmetically.** Only if one is printed. See the previous section — thirty seconds of arithmetic.\n\n**5. Lot number matching the vial, with a date.** Non-negotiable on any peptide and no less so here. The supplier's own lot reference, not a generic certificate, and a test date you can compare against the day the vial shipped.\n\n**What is notably absent from that list** is a request for a reference standard comparison, because none exists. That is not a reason to skip the protocol; it is the reason the mass-spec trace matters more here than it would on a compound with a CAS number.",
      },
      {
        title: "What a Fair Price Looks Like",
        body:
          "Three statements, in order of weight.\n\n**A fair price for a 10 mg Adamax vial is £43 to £50 — £4.30 to £5.00 per mg.** That band contains all six tracked 10 mg listings, and the clustering at £49–£50 from five separate suppliers is the clearest signal on this market that £5.00 per mg is the natural clearing price. Paying inside it needs no justification.\n\n**A fair price for a 5 mg vial is £30 to £43 — £5.99 to £8.50 per mg.** Note that the fair ceiling for a 5 mg vial is above the fair ceiling for a 10 mg vial: that is the fill-size effect, and it is normal. What is not normal is a 5 mg vial at £50, which costs more than a 10 mg vial from five other suppliers. If you are looking at that listing, the question to ask is not whether it is overpriced but what, specifically, you are getting that the £49.99 10 mg vials are not.\n\n**Above £10 per mg on any fill, documentation must be visible before you pay.** No tracked UK listing currently sits there, and there is no particular reason one should: the material cost does not justify it and the documentation market that would justify a premium does not exist for this compound. If a listing appears above that line, the burden is on the seller to show a lot-matched certificate with a mass-spec trace before you buy.\n\n**What this guide deliberately does not do** is name a single supplier to buy from. With a 16% spread across the 10 mg band and no reliable way to compare documentation between seven suppliers from the outside, there is no robust \"best\" to compute — only a band and a checklist. Supplier-by-supplier testing context lives on the [vendors directory](/vendors), the underlying science and the evidence ceiling are in the [Adamax research guide](/research/adamax-research-guide), and readers comparing Adamax against the original will find the [Semax UK supplier guide](/research/semax-suppliers-uk) the more relevant reference point, since Adamax pricing is best read as a premium over its parent rather than in isolation.",
      },
    ],
    faq: [
      {
        question: "How much does Adamax cost in the UK?",
        answer:
          "A 10 mg vial currently sells for £42.99 to £49.99 — £4.30 to £5.00 per milligram — across six tracked listings. A 5 mg vial runs £29.95 to £50.00, which is £5.99 to £10.00 per milligram. The full spread across all ten listings is 2.3×, with most of it coming from fill size rather than supplier quality.",
      },
      {
        question: "Why is a 5 mg Adamax vial sometimes more expensive than a 10 mg one?",
        answer:
          "Because the price is not tracking the material. One tracked supplier lists a 5 mg vial at £50.00, which is more than five other suppliers charge for 10 mg. Twenty to forty percent per-milligram premiums for smaller fills are normal; a 5 mg vial costing more in absolute terms than a 10 mg vial is a margin decision rather than a cost one.",
      },
      {
        question: "What molecular weight should an Adamax COA report?",
        answer:
          "About 1032 Da for the intended adamantyl conjugate — average 1032.21, monoisotopic 1031.49. A certificate reporting 984 Da is describing a different molecule: the same acetylated Semax backbone extended with Ala-Gly but with no adamantane cage. That species appears in third-party laboratory catalogues as 'Adamax lacking adamantane moiety' and is not interchangeable with the advertised product.",
      },
      {
        question: "Does Adamax have a CAS number to check on a certificate?",
        answer:
          "No. There is no CAS Registry Number and no PubChem record for Adamax, so a certificate cannot be checked against a registry standard the way most peptides can. Any vendor printing a CAS number for this compound is quoting something else or fabricating one. Because there is no reference standard, the lot-specific mass-spectrometry trace is the only primary identity evidence available.",
      },
      {
        question: "Is a cheap Adamax listing a red flag?",
        answer:
          "Less than on most compounds. The tracked 10 mg band spans only 16% (£42.99 to £49.99), so a supplier at the bottom of it is not automatically cutting corners. The meaningful warning on Adamax is not price but identity: a listing of any price that cannot produce a lot-matched certificate showing a mass near 1032 with a mass-spectrometry trace is the one to avoid.",
      },
      {
        question: "Does ViralPeps sell Adamax or issue certificates?",
        answer:
          "No. ViralPeps is a price-comparison and research-information site. It does not sell peptides, does not issue or verify certificates of analysis, and does not endorse any supplier. It records what UK suppliers advertise so prices and stated specifications can be compared; the material is sold by those suppliers for laboratory research use only.",
      },
    ],
    references: [
      "ViralPeps compounds.json UK Adamax listings, retrieved 30 November 2026: 10 listings across 7 suppliers, 6 at 10 mg and 4 at 5 mg. Per-mg figures computed as price divided by fill size.",
      "External UK price reference: peptidescanner.co/results/adamax/gb/, read 30 November 2026 — 24 listings, per-mg range £2.47 to £20.13, typical 10 mg band £35–£57, typical 5 mg band £19–£44.",
      "External UK price reference: a UK price-comparison aggregator, read 30 November 2026 — 28 suppliers tracked, 5 mg best price £19.00, average £63.96.",
      "Empirical formula check: C50H69N11O11S computes to 1032.21 g/mol; C54H69N11O11S computes to 1080.26 g/mol (standard average atomic weights, C 12.0107, H 1.00794, N 14.0067, O 15.9994, S 32.065).",
      "Janoshik Analytical price list, adamax analysis, read 30 November 2026: lists 'ADAMAX (984 Da) — Adamax lacking adamantane moiety', sequence Ac-Met-Glu-His-Phe-Pro-Gly-Pro-Ala-Gly-OH, alongside 'ADAMAX (1032 Da)' as a separate target compound.",
      "PubChem PUG-REST, 30 November 2026: name query 'Adamax' returns PUGREST.NotFound; no CAS Registry Number or reference standard exists for the compound.",
      "All price figures are as advertised by suppliers on the date retrieved and exclude shipping. Figures change; verify at the supplier before relying on them.",
    ],
  },
};
