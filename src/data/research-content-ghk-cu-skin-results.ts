import type { ResearchPageContent } from "./research-content-hmg-price";

// appended by Class D queue DAY 5 (ghk-cu, Lane A) — see class-d-article-queue.md
export const ghkCuSkinResultsContent: Record<string, ResearchPageContent> = {
  "ghk-cu-skin-results": {
    slug: "ghk-cu-skin-results",
    compoundSlug: "ghk-cu",
    pullQuote:
      "Look for GHK-Cu skin results and you will find a gene count, not a wrinkle score. There is exactly one randomised human trial of a topical copper peptide with objective skin endpoints, it enrolled thirteen patients, and it found no difference. Everything else in the field is fibroblast culture, rabbit wounds, or a computational screen.",
    quickInfo: [
      { label: "Class", value: "Copper(II) complex of the tripeptide glycyl-L-histidyl-L-lysine (GHK)" },
      { label: "Formula / MW", value: "C14H23CuN6O4+ · 402.92 g/mol · PubChem CID 71587328" },
      { label: "Free peptide", value: "GHK, CID 73587, C14H24N6O4, 340.38 g/mol — a different record" },
      { label: "Randomised human skin trials", value: "One: topical GHK-Cu after CO2 laser resurfacing, n=13 (PMID 16847171)" },
      { label: "Objective result", value: "No significant difference in erythema resolution or wrinkle improvement" },
      { label: "Patient-reported result", value: "Satisfaction significantly higher with GHK-Cu (P = .04)" },
      { label: "In vivo animal data", value: "Three controlled rabbit wound studies, all topical (2003, 2006, 2008)" },
      { label: "UK status", value: "Cosmetic ingredient; research-grade vials are laboratory reagents only" },
    ],
    sections: [
      {
        title: "\"GHK-Cu Skin Results\" Is a Phrase the Trials Have Not Earned",
        body:
          "There is a number that follows GHK-Cu around the internet: four thousand genes. It is repeated on skincare pages, on vendor product cards and on forum threads as though it were a result you could observe in a mirror. It is not. It comes from a computational screen of gene-expression data — an association between GHK and transcript changes in cell lines — and it is the sort of finding that generates a hypothesis, not a facial outcome.\\n\\nThat matters because the actual human skin evidence for this molecule is very small, and the distance between what people say about GHK-Cu and what anybody has measured is the largest gap in the copper-peptide field.\\n\\nThis page is about the results side: what randomised human trials have recorded on skin endpoints, what the mechanism studies actually demonstrate, and where the evidence ceiling sits. The [GHK-Cu compound page](/compounds/ghk-cu) carries the receptor pharmacology and current UK listings; the [comparison with retinol](/research/ghk-cu-vs-retinol) covers the head-to-head question and the trial-design problems that come with it. Read this page expecting a short list, because that is what the literature contains.",
      },
      {
        title: "What the Only Randomised Human Skin Trial Recorded",
        body:
          "There is one randomised human study of a topical GHK-Cu product with objective skin endpoints, and it was published in 2006. Miller and colleagues, in *Archives of Facial Plastic Surgery* (PMID 16847171), enrolled patients who had just had circumferential CO2 laser resurfacing, randomised them to a post-treatment regimen with or without a copper tripeptide complex, and measured erythema with computer analysis and blinded evaluators, along with wrinkle improvement and overall skin appearance at twelve weeks.\\n\\nThirteen patients completed it. The objective results were null: no statistically significant difference between the groups in how quickly erythema resolved, and no significant difference in wrinkle improvement or overall skin quality by objective assessment. All patients improved regardless of arm, which is what you expect after laser resurfacing.\\n\\nWhat did separate the groups was the questionnaire. Patients using the GHK-Cu product reported significantly higher post-treatment improvement in overall skin quality (P = .04). So the study contains two results that point in opposite directions, and both are true: the objective measures found nothing, and the people using the copper peptide said they looked and felt better. That split — objective null, subjective positive — is the single most useful data point in the entire GHK-Cu literature and it is the one every competitor page quotes only half of.\\n\\nA second human study exists but is not a GHK-Cu skin study. Lee and colleagues, in *Annals of Dermatology* in 2016 (PMID 27489425), tested ALAVAX — a topical complex of 5-aminolevulinic acid with the copper-free GHK peptide — in 45 men with male pattern hair loss. It found increase in hair count but no significant difference in hair length or thickness. The material was not GHK-Cu, the route was topical, and the endpoint was hair, not skin. The [user-report review](/research/ghk-cu-user-reports) covers what that study does and does not support for hair claims.",
        table: {
          header: ["Human study", "Design", "Endpoints", "Result"],
          rows: [
            ["Miller 2006 (PMID 16847171)", "Randomised, 13 patients, post-CO2 resurfacing", "Erythema by computer analysis; wrinkle and skin quality by blinded evaluators; patient questionnaire", "Objective: no significant difference. Patient satisfaction: significantly higher with GHK-Cu (P = .04)"],
            ["Lee 2016 (PMID 27489425)", "Randomised, placebo-controlled, 45 men, hair loss", "Total hair count, hair length, hair thickness", "Hair count increased; hair length and thickness not significantly different. Material was ALAVAX, not GHK-Cu"],
            ["Pickart & Margolina 2018 (PMID 29986520)", "Review of gene-expression data", "Transcript expression in cell lines", "Reported association with gene sets; 31.2% of the genes in the assay, in culture — not a clinical outcome"],
          ],
        },
      },
      {
        title: "Why the Evidence Is Mostly In Vitro, and What That Means",
        body:
          "Almost all of the biological argument for GHK-Cu is done in a dish. Dermal fibroblasts — the cells that build and maintain the skin's extracellular matrix — are treated with the copper complex and the output is measured: collagen, elastin and glycosaminoglycan synthesis, matrix metalloproteinase and TIMP activity, VEGF and bFGF expression.\\n\\nThat work is real and it is not nothing. A 2026 systematic review by Najafi and colleagues, in the *Archives of Internal Medicine Research* (PMID 42787770), ran PRISMA methodology across PubMed, ScienceDirect and the Cochrane CENTRAL registry, screened 1,247 records down to 64 for qualitative synthesis, and concluded that GHK-Cu has accumulated more than four decades of pre-clinical evidence with a deep, mechanistically coherent body of data.\\n\\nIt also stated the ceiling in the same breath: the clinical literature in humans remains thin and fragmented, most randomised trials are small, they are conducted on facial cosmetic creams, and they are rarely paired with a delivery technology capable of reliably crossing the stratum corneum. The review is careful about a point that the marketing never is — the barrier problem. Skin is designed to keep large charged molecules out, and whether GHK-Cu reaches the dermis in a topical product is a question formulation chemists are still working on.\\n\\nThe review names the delivery route that might change this — microneedle platforms, dissolvable patches, dermaroller-assisted serums — and records that it has not been evaluated in a single registered, adequately powered human randomised controlled trial in the peer-reviewed literature. Until that trial exists, the honest description of GHK-Cu skin evidence is a well-mapped mechanism in culture with a small and mostly unmeasured translation into people.",
      },
      {
        title: "The In Vivo Evidence Is Rabbit, and It Is Topical",
        body:
          "The animal wound-healing studies that get cited as GHK-Cu's \"in vivo\" evidence are worth reading properly, because the details make them narrower than the phrase suggests.\\n\\nThere are three controlled studies, all in rabbits, all using a topical tripeptide-copper complex: Gul and colleagues, in *Veterinary Dermatology* in 2008 (PMID 18177285), tested the complex against helium-neon laser on wound healing; Cangul and colleagues, in the same journal in 2006 (PMID 17083573), compared the topical tripeptide-copper complex with zinc oxide on open wounds; and Canapp and colleagues, in *Veterinary Surgery* in 2003 (PMID 14648529), looked at healing of ischaemic open wounds.\\n\\nAll three are rodent-model — actually lagomorph — wound studies, all three are topical, and none is human. They support the wound-healing rationale for the copper complex: matrix production and re-epithelialisation in an open wound. They do not support a claim about wrinkles or photoageing, because no rabbit has ever had a wrinkle study run for GHK-Cu.\\n\\nThis is why the [retinol comparison](/research/ghk-cu-vs-retinol) is worth reading: retinol has randomised, vehicle-controlled facial wrinkle trials in humans; GHK-Cu has a rabbit wound literature and a single human trial with null objective endpoints. Those are not the same quality of evidence and the comparison only works if you pretend they are.",
      },
      {
        title: "The Gene-Expression Claim, Correctly Quoted",
        body:
          "The \"four thousand genes\" line comes from a body of work associated with Loren Pickart and Anna Margolina, most often summarised as the 2018 review in the *International Journal of Molecular Sciences* (PMID 29986520). The claim is usually rendered as \"GHK altered the expression of 4,000 human genes\", or \"31% of the genome\".\\n\\nThe correct reading is narrower. The figure is 31.2% of the genes in a specific assay, measured in cell culture — a computational screen of a transcript dataset, not a measurement of what happens in a human skin biopsy after a topical application. Profiling reported associations across gene sets involved in DNA repair, antioxidant defence and tissue remodelling. It is a genuine and interesting signal about the molecule's biology. It is not an efficacy result and it is not a skin outcome.\\n\\nThat distinction becomes more than a technicality when you look at who has done the work. The 2026 systematic review's own conflict-of-interest statement records that approximately 35% of the GHK-Cu primary literature in its 2005-2026 inclusion window has Pickart or Margolina (Skin Biology Inc.) as an author, and that Pickart was the original isolator of the peptide and held commercial interests in the field for decades. The review is careful and fair about this — it describes the group's contributions as scientifically substantive and the gene-expression work as foundational. But it also says plainly that the concentration of authorship in a small number of investigators limits the independence of the evidence base. That is not a criticism you will find on a page selling copper peptide serum.",
      },
      {
        title: "Where the Human Evidence Is Thin — and Where It Is Absent",
        body:
          "Thin and absent are different, and the GHK-Cu skin record contains both.\\n\\nWhat is absent: a randomised human trial of GHK-Cu with a wrinkle endpoint in photoaged adults; a trial of any GHK-Cu product with a DXA, ultrasound or biopsy-based measurement of dermal thickness written as an efficacy result; a registered, powered trial of a delivery route that reliably crosses the stratum corneum. None of these exists published in the peer-reviewed literature.\\n\\nWhat is thin: one randomised human trial of a topical copper peptide with objective skin endpoints, thirteen patients, in a post-surgical wound-healing context rather than a photoageing one, with a null objective result and a positive patient-reported one. One hair trial that was not GHK-Cu. Three rabbit wound studies. A large, coherent in-vitro literature and a computational gene screen.\\n\\nWhat that supports is narrower than the marketing: a plausibly interesting copper-peptide mechanism in cell culture, tested topically in a small number of people with mixed objective and subjective results, in a wound-healing context rather than a cosmetic one. That is a real thing to say. It is not the same as a clinically proven anti-ageing ingredient, and the gap between the two statements is where most of the copper-peptide category lives.",
      },
      {
        title: "What This Means If You Are Reading for a Research Context",
        body:
          "GHK-Cu is sold in the UK as a research reagent for laboratory use only; it is a cosmetic ingredient in topical products and is not an approved medicine. Nothing on this page is a dosing protocol or a suggestion that trial results transfer to unsupervised use.\\n\\nFor a researcher the practical consequence of the missing skin data is straightforward. Any study design intending to measure a dermal outcome needs its own objective endpoint — biopsy, ultrasound, or a validated wrinkle scale — because the reference literature supplies none beyond the Miller 2006 trial's null result. Any design examining delivery needs to state how the copper complex crosses the stratum corneum, because the 2026 review's central point is that no adequately powered human trial has done that.\\n\\nFor a reader, the discipline is to ask which paper a number comes from. The \"four thousand genes\" is a screen. The \"31%\" is a fraction of an assay. The one randomised human trial had thirteen patients and found no objective difference. A page that gives you a wrinkle outcome without a citation is inferring one. The same question — what the paperwork actually documents — is what the [guide to reading a COA](/research/how-to-read-a-coa) is about.\\n\\nThe chemistry is at least settled: PubChem CID 71587328, formula C14H23CuN6O4+, 402.92 g/mol, a tripeptide — glycine, histidine, lysine — holding a copper(II) ion. The free peptide is a separate record at 340.38 g/mol, which is where the common \"GHK-Cu, 340 Da\" error comes from. The full listings sit on the [GHK-Cu compound page](/compounds/ghk-cu); the supplier question is covered by the [vendors directory](/vendors).",
      },
    ],
    faq: [
      {
        question: "Is GHK-Cu clinically proven for skin?",
        answer:
          "No. There is one randomised human trial of a topical GHK-Cu product with objective skin endpoints (PMID 16847171), it enrolled 13 patients, and it found no significant objective difference in erythema resolution or wrinkle improvement; patient satisfaction was significantly higher (P = .04). A 2026 systematic review (PMID 42787770) concluded that human clinical literature remains thin and fragmented.",
      },
      {
        question: "Why do pages say GHK-Cu affects 4,000 genes?",
        answer:
          "That figure comes from a computational gene-expression screen in cell culture, reported in the 2018 review by Pickart and Margolina (PMID 29986520). The correct reading is 31.2% of the genes in the assay, in culture — an hypothesis-generating association, not a clinical outcome or a skin measurement.",
      },
      {
        question: "What did the 2006 laser-resurfacing trial actually find?",
        answer:
          "Miller and colleagues (PMID 16847171) randomised 13 patients after CO2 laser resurfacing to a topical copper tripeptide complex or a control regimen. Computer analysis and blinded evaluators found no significant difference in erythema resolution, wrinkle improvement or overall skin quality. Patient-reported improvement was significantly higher with GHK-Cu (P = .04).",
      },
      {
        question: "Does GHK-Cu work on wrinkles?",
        answer:
          "Not established. No randomised human trial of a topical GHK-Cu product has reported a significant wrinkle endpoint in photoaged adults. The gene-expression work is cell-culture data; the wound-healing studies are in rabbits; the single human trial with skin endpoints found no objective difference. A page promising a wrinkle outcome is inferring it.",
      },
      {
        question: "Is GHK-Cu licensed as a medicine in the UK?",
        answer:
          "No. It appears as a cosmetic ingredient in topical products and as a research reagent sold for laboratory use only. ViralPeps compares listings and does not sell peptides, does not supply them, and does not issue certificates of analysis. Whether a given vial is what its label says is a question for the supplier's own documentation.",
      },
    ],
    references: [
      "Miller TR, Wagner JD, Baack BR, Eisbach KJ. Effects of topical copper tripeptide complex on CO2 laser-resurfaced skin. Arch Facial Plast Surg. 2006 Jul-Aug;8(4):252-9. DOI 10.1001/archfaci.8.4.252. PMID 16847171. Randomised; 13 patients completed; no significant between-group difference in erythema or objective wrinkle assessment; patient satisfaction significantly higher with GHK-Cu (P = .04).",
      "Najafi N, Maatouk H, Vardanyan KG, Vartanian KB, Agrawal DK. A Systematic Review of the Mechanisms and Therapeutic Applications of GHK-Cu in Topical Microneedle Delivery: A Case for Expanded Clinical Trials. Arch Intern Med Res. 2026 Jul;9(3):269-293. DOI 10.26502/aimr.0255. PMID 42787770. PRISMA; 1,247 records screened to 64 retained, 2005-2026; human clinical literature thin and fragmented; microneedle delivery not evaluated in a single registered adequately powered human RCT. Conflict-of-interest statement records ~35% of GHK-Cu primary literature in the inclusion window authored by Pickart or Margolina (Skin Biology Inc.).",
      "Lee WJ, Sim HB, Jang YH, Lee SJ, Kim do W, Yim SH. Efficacy of a Complex of 5-Aminolevulinic Acid and Glycyl-Histidyl-Lysine Peptide on Hair Growth. Ann Dermatol. 2016 Aug;28(4):438-43. DOI 10.5021/ad.2016.28.4.438. PMID 27489425. ALAVAX (5-ALA + GHK, copper-free, topical), 45 men, 6 months; hair count increased, hair length and thickness not significantly different.",
      "Pickart L, Margolina A. Regenerative and Protective Actions of the GHK-Cu Peptide in the Light of the New Gene Data. Int J Mol Sci. 2018;19(7):1987. DOI 10.3390/ijms19071987. PMID 29986520. Source of the gene-expression figure; 31.2% of genes in the assay, in cell culture.",
      "Gul NY, Topal A, Cangul IT, Yanik K. The effects of topical tripeptide copper complex and helium-neon laser on wound healing in rabbits. Vet Dermatol. 2008 Feb;19(1):7-14. PMID 18177285.",
      "Cangul IT, Gul NY, Topal A, Yilmaz R. Evaluation of the effects of topical tripeptide-copper complex and zinc oxide on open-wound healing in rabbits. Vet Dermatol. 2006 Dec;17(6):417-23. PMID 17083573.",
      "Canapp SO Jr, Farese JP, Schultz GS, Gowda S. The effect of topical tripeptide-copper complex on healing of ischemic open wounds. Vet Surg. 2003 Nov-Dec;32(6):515-23. PMID 14648529.",
      "PubChem compound record CID 71587328, retrieved via PUG REST 15 December 2026: Title 'Prezatide copper'; MolecularFormula C14H23CuN6O4+; MolecularWeight 402.92; InChIKey NZWIFMYRRCMYMN-ACMTZBLWSA-M. Free tripeptide GHK: CID 73587, C14H24N6O4, 340.38 g/mol — a separate record.",
    ],
  },
};
