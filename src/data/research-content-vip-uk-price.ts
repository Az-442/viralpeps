import type { ResearchPageContent } from "./research-content-hmg-price";

// appended by Class C queue day 20 (VIP) — see class-c-article-queue.md
export const vipPriceContent: Record<string, ResearchPageContent> = {
  "vip-uk-price-guide": {
    slug: "vip-uk-price-guide",
    compoundSlug: "vip",
    pullQuote:
      "Sixteen priceable UK VIP listings spanning £2.90 to £11.00 per milligram. The number that matters is not the spread — it is that the 5 mg band costs 78% more per milligram than the 10 mg band, which every price index on the market normalises away.",
    quickInfo: [
      { label: "Compound", value: "VIP (Vasoactive Intestinal Peptide), 28 residues" },
      { label: "UK priceable listings", value: "16 with both a price and a stated dosage" },
      { label: "Dosage bands", value: "5 mg and 10 mg only" },
      { label: "5 mg band", value: "n=7 · £3.00 to £11.00/mg · median £8.00/mg" },
      { label: "10 mg band", value: "n=9 · £2.90 to £8.50/mg · median £4.49/mg" },
      { label: "Band gap", value: "5 mg median is 78% higher per mg than 10 mg" },
      { label: "Cheapest sticker", value: "£15.00 — NovaVitality, 5 mg" },
      { label: "Cheapest milligram", value: "£2.90/mg — Raccoon Peptides, 10 mg at £29.00" },
      { label: "Identity check", value: "C₁₄₇H₂₃₇N₄₃O₄₃S — two published vendor formulas are wrong" },
    ],
    sections: [
      {
        title: "Why £2.90 and £11.00 Are the Same Number",
        body:
          "A 5 mg vial at £15.00 and a 10 mg vial at £29.00 are, on the sticker, £14 apart. Per milligram they are £3.00 and £2.90 — a two percent difference. This is the whole argument for normalising VIP prices, and it is the reason the sticker is the least useful figure on any supplier page.\n\nThe reverse case is more instructive. The cheapest sticker in the entire UK VIP market is £15.00. The cheapest milligram in the entire market is £2.90 — from a vial costing £29.00, nearly twice as much money. Neither figure is wrong; they answer different questions. If you are buying once and need a small quantity, £15.00 is the correct purchase and the unit economics are irrelevant. If you are buying repeatedly, the £29.00 vial is cheaper per unit of material by a margin that compounds.\n\nThe UK VIP catalogue currently splits into exactly two bands. **Seven listings at 5 mg**, ranging from £3.00 to £11.00 per milligram with a median of £8.00. **Nine listings at 10 mg**, ranging from £2.90 to £8.50 per milligram with a median of £4.49. There are no 2 mg listings in the tracked set and no 20 mg listings, which distinguishes VIP from most peptides on this site — it is a two-presentation market, not a ladder.\n\nThat structure is what makes the band comparison worth doing. With only two points on the size axis, the effect of vial size on unit cost can be isolated cleanly, and the effect is large.",
        table: {
          header: ["Dosage band", "Listings", "Cheapest £/mg", "Median £/mg", "Dearest £/mg"],
          rows: [
            ["5 mg", "7", "£3.00", "£8.00", "£11.00"],
            ["10 mg", "9", "£2.90", "£4.49", "£8.50"],
            ["Whole market", "16", "£2.90", "£5.75", "£11.00"],
          ],
        },
      },
      {
        title: "The Finding Nobody Publishes: Halve the Vial, Double the Unit Cost",
        body:
          "The median 5 mg listing costs **£8.00 per milligram**. The median 10 mg listing costs **£4.49 per milligram**. The smaller vial costs 78% more per unit of material.\n\nThis is not a small correction to a flat market. In a market that priced linearly, halving the vial would halve the sticker and leave the per-milligram figure unchanged. What actually happens is that the sticker does not halve — it drops by roughly a third — so the per-milligram figure rises. The 5 mg buyers are, in aggregate, paying a substantial premium for the convenience of buying less.\n\nWhy any price index misses this: every comparison page on the market normalises **to** 10 mg. That is a reasonable methodological choice — it is the modal presentation — but it has a side effect nobody states. If you convert a 5 mg listing to its 10 mg equivalent by doubling the price, you generate a number that compares favourably with real 10 mg listings and efficiently conceals the fact that the 5 mg buyer actually paid more per milligram. The normalisation is correct arithmetic applied to the wrong question. The per-milligram column is the honest one, and it is the one the normalisation replaces.\n\nThere is a defensible reason for the gap and it is worth acknowledging rather than dismissing. Lyophilisation, vial filling, labelling, batch testing and shipping all carry fixed costs that do not scale with the milligram count. A 5 mg vial and a 10 mg vial cost a supplier nearly the same to produce as objects, so the smaller vial necessarily carries a higher unit cost. A 78% premium is larger than those fixed costs alone would explain, but the direction is not a conspiracy.\n\nWhat the fixed-cost explanation does not do is change the buyer's arithmetic. If your work needs 10 mg, buy the 10 mg band and pay a median £4.49/mg. If it needs 5 mg, the premium is real and you should recognise it as the price of buying the exact quantity rather than buying the cheaper unit.",
      },
      {
        title: "Where the Two Bands Overlap — and What That Tells You",
        body:
          "The bands are not cleanly separated. The cheapest 5 mg listings undercut the dearest 10 mg listings, and the overlap is where the actual buying decisions sit.\n\nAt the bottom of the 5 mg band is a £15.00 listing — £3.00/mg — sitting alongside a £29.00 10 mg at £2.90/mg. Those two are within four percent of each other per milligram, which means the smaller vial has been priced as if the supplier were competing on unit cost rather than on convenience. That is a competitive listing.\n\nAt the other end, the dearest 5 mg listing is £55.00, or £11.00/mg — nearly four times the cheapest milligram in the market, and more than double the median of its own band. A buyer selecting that listing is paying a premium that cannot be attributed to vial-size fixed costs.\n\nTwo patterns are worth noting in the 10 mg band specifically. Several listings cluster tightly at £44.90, which suggests price-matching rather than independent cost-plus pricing; and the dearest 10 mg at £8.50/mg is a £85.00 vial, which sits above several 5 mg alternatives on sticker while offering twice the material. The 10 mg band's cheap end is genuinely good value and its expensive end is not defended by any visible specification difference.\n\nOne structural warning. Fifteen of the twenty-one tracked VIP source entries carry no parseable dosage field at all. That is an inventory gap in the underlying data, not a property of the market — those listings exist and are priced, but they cannot be placed in a band. The sixteen that can be priced are the basis for every figure in this article, and the true market is somewhat larger than the sixteen.",
        table: {
          header: ["Supplier", "Dosage", "Price", "£ per mg", "Position"],
          rows: [
            ["Raccoon Peptides", "10 mg", "£29.00", "£2.90", "Cheapest per mg"],
            ["Proforma Peptides", "10 mg", "£30.00", "£3.00", "10 mg low"],
            ["NovaVitality", "5 mg", "£15.00", "£3.00", "Cheapest sticker"],
            ["VialVerse", "10 mg", "£32.00", "£3.20", "10 mg low"],
            ["Kensington Labs UK", "10 mg", "£44.90", "£4.49", "10 mg median"],
            ["Bio Peptides UK", "10 mg", "£44.90", "£4.49", "10 mg median"],
            ["Bionik Peptides", "10 mg", "£55.00", "£5.50", "10 mg high"],
            ["Bluewell Peptides", "10 mg", "£59.95", "£6.00", "10 mg high"],
            ["Peptides Lab UK", "10 mg", "£67.00", "£6.70", "10 mg high"],
            ["Pure Peptides UK", "5 mg", "£40.00", "£8.00", "5 mg median"],
            ["BuyReta", "5 mg", "£40.00", "£8.00", "5 mg median"],
            ["Midshire Labs", "10 mg", "£85.00", "£8.50", "Dearest 10 mg"],
            ["Express Peptides", "5 mg", "£45.00", "£9.00", "5 mg high"],
            ["PeptidesNextDay", "5 mg", "£55.00", "£11.00", "Dearest per mg"],
          ],
        },
      },
      {
        title: "The Certificate Check That Matters for VIP",
        body:
          "VIP is one of the few compounds on this site where a certificate of analysis can be checked against a public, unambiguous reference — and where doing so immediately catches errors, because UK suppliers are publishing them.\n\nThe reference values: formula **C₁₄₇H₂₃₇N₄₃O₄₃S**, average mass **3326.84 g/mol**, sequence **HSDAVFTDNYTRLRKQMAVKKYLNSILN** terminating in an **amide** (ChEMBL CHEMBL1981592; UniProt P01282 residues 125–152).\n\nNow the trap. Two UK suppliers publish different formulas for the same 10 mg presentation: one lists C₁₄₇H₂₃₈N₄₄O₄₂S at 3325.8, another C₁₄₇H₂₃₇N₄₃O₄₂S at 3326.8. Both are wrong, and both are wrong by roughly the same amount — about one dalton — which is why neither has been challenged. The error is that both have written a C-terminal **free acid** oxygen count onto a molecule that terminates in an **amide**. The amide form loses one oxygen, gains one nitrogen and gains one hydrogen relative to the acid. Neither supplier's formula reflects that.\n\n**What to demand on the certificate.** A lot-specific mass-spectrometry trace, not a generic purity percentage. An HPLC purity figure tells you how clean the preparation is; it tells you nothing about what the preparation is. For VIP specifically, the mass-spec report should be consistent with a ~3326.8 average mass and should identify the C-terminal amide. If a supplier is selling a free-acid preparation, the mass will differ and the material is a different molecule.\n\n**The second check nobody mentions.** VIP's own precursor produces a second peptide — PHM-27, 27 residues, HADGVFTSDFSKLLGQLSAKKYLESLM. No UK supplier page reviewed for this article mentions it. A chromatogram with a substantial secondary peak can be checked against it cheaply. This is not a claim that any supplier is shipping the wrong peptide; it is that the check exists and costs nothing.\n\n**The third check, specific to this peptide.** VIP contains a methionine at position 17. Methionine oxidises to methionine sulfoxide, and each oxidation adds 16 Da. A mass-spec trace showing the correct main peak plus a species 16 Da heavier is showing oxidation, which is a handling and storage issue rather than an identity failure. Suppliers specifying storage at −20 °C and avoidance of vigorous shaking are describing a real liability.\n\nThe general method for reading these documents is in the [COA reading guide](/research/how-to-read-a-coa), and the handling side is covered in the [reconstitution guide](/research/peptide-reconstitution-guide).",
      },
      {
        title: "What a Fair Price Looks Like",
        body:
          "For the 10 mg band, the defensible range is roughly £2.90 to £6.00 per milligram. That is where nine of the nine tracked 10 mg listings sit except the £8.50 outlier, and it is a spread of about 2:1 — wide, but consistent with a market where suppliers differ on testing depth, delivery and overhead rather than on material cost.\n\nFor the 5 mg band the picture is less forgiving. Only three of seven listings fall below £6.00/mg, and the median of £8.00 sits above the *dearest* defensible 10 mg. A 5 mg buyer who pays the band median is paying more per milligram than they would for the most expensive reasonable 10 mg vial. That is not a reason never to buy 5 mg — it is a reason to buy the cheap end of the 5 mg band or to step up.\n\n**A practical rule.** Divide before you compare, and compare inside the band. A £15.00 5 mg and a £29.00 10 mg are not comparable on sticker; they are comparable at £3.00 and £2.90 per milligram, which makes the £29.00 the better value and the £15.00 the better purchase if the quantity is sufficient.\n\n**What the price does not tell you.** None of this analysis says anything about whether the material is what the label claims. The cheapest listing and the dearest listing in this table have identical obligations to publish an accurate certificate, and the only way to establish that they met them is to read the certificate. The [VIP research guide](/research/vip-research-guide) covers the identity checks in full, and the [full supplier directory](/vendors) lists every supplier tracked across the site if you want to compare a vendor's conduct on other compounds before buying VIP from them.\n\n**On the total market.** A competing index reports a much wider range on this compound, from around £27 to over £370 with an average near £72. Those figures are a different measurement — a different supplier set, a different normalisation, and a different date. Treat any single price index, including this one, as a snapshot of a subset rather than as the market.",
      },
      {
        title: "The Premiums Worth Paying and the Ones That Are Not",
        body:
          "Three premiums recur in this market. Only one of them is defensible at any price.\n\n**Vial size, the small one.** As set out above, moving from 10 mg to 5 mg costs about 78% more per milligram at the median. It is a real cost, explained partly by fixed filling costs, and it is worth paying only when the smaller quantity is genuinely what the work needs. If it is not, it is the most expensive mistake in the table.\n\n**Presentation format.** At least one UK supplier lists VIP as a nasal spray rather than a lyophilised powder. This is not a gratuitous premium in the way a fancy box would be — a spray is a delivery format, and given a two-minute blood half-life, delivery route is not a trivial variable. It is also not a specification upgrade: a spray formulation has different stability characteristics from a lyophilised powder, and it cannot be reconstituted to arbitrary concentrations. Pay for it if your work needs that route; do not pay for it on the assumption that it is better material.\n\n**Brand recognition.** This is the one to refuse. In a sixteen-listing market where two published formulas are demonstrably wrong, a familiar name is not evidence of rigour — it is evidence of marketing. The correct test is the certificate, and it is available from any listing that takes the material seriously.",
      },
      {
        title: "Summing Up a Two-Band Market",
        body:
          "Sixteen priceable listings, two presentations, and a per-milligram spread of nearly 4:1. The structural finding is the band effect: the 5 mg median costs 78% more per milligram than the 10 mg median, and no comparison page on the market shows this because they all normalise to 10 mg.\n\nThe buying rules are simple and they follow from the data.\n\n- **Divide by milligrams before comparing anything.** A £14 sticker gap can be a two percent unit difference or a fourfold one.\n- **Compare inside the band.** The 5 mg and 10 mg markets price differently and pooling them produces a meaningless median.\n- **Buy the cheap end of the band you need.** The spread within each band is large enough that position in it matters more than the band itself.\n- **Check the formula before the price.** C₁₄₇H₂₃₇N₄₃O₄₃S at 3326.84. Two UK suppliers currently publish versions of this that are wrong.\n- **Treat a purity percentage as the start of the certificate, not the end of it.** Purity says how clean; mass spectrometry says what.\n\nVIP is better characterised than most of the market — the sequence is in UniProt, the formula is in ChEMBL, the human trial record is real and includes a large negative result. That should make it easier to buy well, not harder. The material in the vial is either the amidated 28-mer at the stated mass or it is not, and the certificate is the only document that answers that question. Everything in this article is arithmetic on top of that answer.",
      },
    ],
    faq: [
      {
        question: "How much does VIP cost per milligram in the UK?",
        answer:
          "Across 16 UK listings with a stated dosage, £2.90 to £11.00 per milligram. The 10 mg band runs £2.90 to £8.50 with a median of £4.49; the 5 mg band runs £3.00 to £11.00 with a median of £8.00. The whole-market median is £5.75 per milligram.",
      },
      {
        question: "Why is a 5 mg vial not half the price of a 10 mg vial?",
        answer:
          "Because filling, lyophilisation, labelling, batch testing and shipping are fixed costs that do not scale with the milligram count. The result in the UK VIP market is that the 5 mg band's median cost per milligram (£8.00) is 78% higher than the 10 mg band's (£4.49). The direction is explained by fixed costs; the size of the premium is not fully explained by them.",
      },
      {
        question: "What formula should a VIP certificate of analysis show?",
        answer:
          "C147H237N43O43S, average mass 3326.84 g/mol, for the C-terminally amidated 28-residue peptide (ChEMBL CHEMBL1981592; UniProt P01282 residues 125-152). Two UK suppliers currently publish C147H238N44O42S and C147H237N43O42S — both are wrong, both by about one dalton.",
      },
      {
        question: "Is the cheapest VIP listing the best value?",
        answer:
          "Not necessarily, and the two answers are usually different listings. The cheapest sticker in the UK market is £15.00 for 5 mg (£3.00/mg); the cheapest milligram is £2.90/mg from a £29.00 10 mg vial. Which is better depends on how much material the work actually needs.",
      },
      {
        question: "Does ViralPeps sell VIP or issue certificates?",
        answer:
          "No. ViralPeps is a comparison and research-information site. It does not sell peptides, does not issue certificates of analysis, and does not verify supplier documentation. Prices are compiled from public supplier listings for comparison only; the material is sold by those suppliers for laboratory research use only.",
      },
    ],
    references: [
      "ViralPeps VIP price index, compiled from src/data/compounds.json (vip sources), 1 December 2026: 21 tracked source rows, 16 with both a price and a parseable dosage. 5 mg band n=7 (£3.00-£11.00/mg, median £8.00); 10 mg band n=9 (£2.90-£8.50/mg, median £4.49); all n=16 (£2.90-£11.00/mg, median £5.75).",
      "ChEMBL CHEMBL1981592 (AVIPTADIL) — full_molformula C147H237N43O43S, full_mwt 3326.84, sequence HSDAVFTDNYTRLRKQMAVKKYLNSILN, max_phase 3.0. Accessed 1 December 2026.",
      "UniProt P01282 (VIP_HUMAN) — mature peptide at residues 125-152; PHM-27 at 81-107 (HADGVFTSDFSKLLGQLSAKKYLESLM); PHV-42 at 81-122. Accessed 1 December 2026.",
      "Said SI, Mutt V. Polypeptide with broad biological activity: isolation from small intestine. Science. 1970 Sep 18. PMID 5450698.",
      "Harmar AJ, et al. Pharmacology and functions of receptors for vasoactive intestinal peptide and pituitary adenylate cyclase-activating polypeptide: IUPHAR review 1. Br J Pharmacol. 2012 May;166:4-17. PMID 22289055.",
      "Monoisotopic and average mass checks computed from the verified UniProt sequence with a C-terminal amide, 1 December 2026. C-terminal free-acid and amide forms differ by one O, one N and one H.",
      "CAS 37221-79-7 appears on UK supplier specification sheets but could not be confirmed against a primary registry on 1 December 2026 (PubChem HTTP 503 throughout; CAS Common Chemistry API unauthorised). Omitted from this article rather than repeated unverified.",
    ],
  },
};
