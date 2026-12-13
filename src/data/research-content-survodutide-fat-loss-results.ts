import type { ResearchPageContent } from "./research-content-hmg-price";

// appended by Class D queue DAY 3 (survodutide, Lane A) — see class-d-article-queue.md
export const survodutideFatLossResultsContent: Record<string, ResearchPageContent> = {
  "survodutide-fat-loss-results": {
    slug: "survodutide-fat-loss-results",
    compoundSlug: "survodutide",
    pullQuote:
      "The largest trial of survodutide yet run gave it to 3,671 people for a median of 22 months. The weight-loss numbers were not the headline. The headline was that 19.3% to 20.8% of them stopped because of gastrointestinal effects, against 1.9% on placebo.",
    quickInfo: [
      { label: "Class", value: "GCGR / GLP-1R dual agonist, 29 residues, C18 fatty diacid acylated" },
      { label: "Formula / MW", value: "C192H289N47O61 · 4,232 g/mol (PubChem CID 171378821)" },
      { label: "CAS", value: "2805997-46-8" },
      { label: "Obesity trial", value: "SYNCHRONIZE-1, 76 weeks, NEJM 2026 (PMID 42253238)" },
      { label: "Weight change, 6.0 mg", value: "−13.0% vs −5.4% placebo, treatment-regimen estimand" },
      { label: "Largest trial", value: "SYNCHRONIZE-CVOT, 5,530 randomised, median 22 months (PMID 43003106)" },
      { label: "Liver (imaging)", value: "84.2% vs 24.3% achieved ≥30% liver-fat reduction at 48 weeks (PMID 42252333)" },
      { label: "Body composition", value: "No published DXA or fat-mass/lean-mass endpoint in any trial" },
    ],
    sections: [
      {
        title: "\"Survodutide Fat Loss\" Does Not Mean What the Pages Say It Means",
        body:
          "Search the phrase and you get a number: 18.7%, or 16.6%, or 14.9%. Three different figures, presented as one thing. They are not.\n\n18.7% is from a phase 2 dose-finding trial that ran 46 weeks and used a planned-treatment analysis. 16.6% is the *efficacy estimand* of the phase 3 obesity trial — a figure that models what happens if the drug is taken as intended. 13.0% is the same phase 3 trial under the *treatment-regimen estimand*, which counts participants according to how they were actually treated, and is the figure the trial's own primary publication leads with. None of the three is wrong. Quoting them interchangeably is, because they answer three different questions about the same molecule.\n\nThis page is about what the trials actually measured on body weight and body fat, and — the part almost nobody prints — what they measured on the price of getting there. The [survodutide compound page](/compounds/survodutide) carries receptor pharmacology and current UK listings; this is the results side.",
      },
      {
        title: "The Largest Trial in the Programme Never Reported Weight Loss",
        body:
          "SYNCHRONIZE-CVOT enrolled 5,530 adults across 524 sites in 34 countries and followed them for a median of 22.0 months — by a wide margin the biggest human exposure survodutide has had (Bozkurt et al., *Lancet*, 12 December 2026, PMID 43003106). It randomised people with a BMI of 27 or above who also had established cardiovascular disease, at least two obesity complications, or elevated cardiovascular risk. Two survodutide doses were up-titrated to 3.6 mg and 6.0 mg weekly.\n\nIts primary endpoint was a five-point composite: cardiovascular death, non-fatal stroke, non-fatal myocardial infarction, ischaemia-related coronary revascularisation, or a heart failure event. It occurred in 136 of 3,671 survodutide participants (3.7%) and 76 of 1,836 on placebo (4.1%) — a hazard ratio of 0.89, 95% CI 0.67 to 1.18, with p<0.0001 for non-inferiority.\n\nThe honest reading is narrow. The trial was built to exclude cardiovascular harm, not to demonstrate benefit, and the confidence interval spans a 33% relative reduction to an 18% relative increase. What it does establish is that a glucagon-receptor agonist, given for nearly two years to people with cardiovascular disease, did not increase major cardiovascular events. That was a real open question about this class, and it is now answered.\n\nWhat the trial did not report in its abstract is any weight outcome at all. Every competitor page reviewed for this article cites SYNCHRONIZE-1 — the 76-week obesity trial — and none of them cites the larger CVOT, because it does not supply the number they want.",
      },
      {
        title: "What SYNCHRONIZE-1 Actually Reported at 76 Weeks",
        body:
          "The pivotal obesity trial took in men and women with obesity but no diabetes, across several countries, for 76 weeks (le Roux et al., *NEJM*, 20 August 2026, PMID 42253238). Its primary, treatment-regimen reading was **12.2%** average loss in the 3.6 mg arm and **13.0%** in the 6.0 mg arm, set against **5.4%** on placebo. Analysed instead on the efficacy estimand, the same trial reports **16.6%** and **3.2%**.\\n\\nThe gap between those pairs is not a rounding difference and it is not a scandal — it is one trial answering two questions. The treatment-regimen reading describes what befell the whole assigned population, including everyone who could not tolerate the drug and quit. The efficacy reading describes a counterfactual in which adherence holds. If someone is weighing whether to use it, the first is the more informative of the two, and it is the one the investigators led with.\\n\\nA third analysis sits beside them. SYNCHRONIZE-2 recruited people who had both obesity and type 2 diabetes, ran the same 76 weeks, and its treatment-regimen results were **8.2%** for the 3.6 mg dose and **9.8%** for 6.0 mg, against **3.9%** for placebo (Wharton et al., *NEJM*, 3 December 2026, PMID 42820639). Those lower percentages do not reflect a weaker molecule. They reflect what happens to weight change in a diabetic population taking glucose-lowering co-medication, and lining SYNCHRONIZE-2 up against SYNCHRONIZE-1 as though it were a dose-response is a category error.\\n\\nHow the trial's dose arms behaved inside SYNCHRONIZE-1 is set out on the [survodutide vs mazdutide comparison](/research/survodutide-vs-mazdutide), which places its design next to GLORY-1. Briefly: the step from 3.6 to 6.0 mg returned 0.8 percentage points of extra weight change, while gastrointestinal event rates moved from 80.9% to 89.7%.",
      },
      {
        title: "Where the Fat Actually Went: The Liver Trial",
        body:
          "If the question is specifically about fat rather than weight, the trial with the most direct answer is not an obesity trial. It is SYNCHRONIZE-MASLD, which took 216 people with obesity and at-risk metabolic dysfunction-associated steatotic liver disease, allocated them 2:1 to survodutide 6.0 mg or placebo, treated them for 48 weeks, and measured hepatic fat by MRI proton density fat fraction — an imaging measure, not a biopsy (Kaplan et al., *Nat Med*, 2026;32(8):2948–2958, PMID 42252333).\n\nThe result is the most striking number in the whole survodutide record. **84.2% of survodutide-treated participants achieved at least a 30% reduction in liver fat, against 24.3% on placebo**, using the efficacy estimand. Both co-primary endpoints were met.\n\nTwo cautions attach, and both matter. First, that figure sits on the efficacy estimand, so the treatment-regimen figure will be lower — the same discipline that applies to the 16.6% above applies here. Second, a 30% relative reduction in liver fat on an MRI scan is a different measurement from MASH resolution on a biopsy, and the phase 2 liver trial that produced the biopsy result measured a different thing in a different population over a different duration. An imaging endpoint is earlier and softer. It is not MASH resolution under another name, and pages that slide between the two are doing the reader damage.\n\nWhat the liver trial does establish is that the glucagon arm is doing something measurable to hepatic fat. Whether that is the mechanism, or a consequence of eating less, is the next question.",
      },
      {
        title: "The Mediation Analysis: How Much of the Benefit Is Just Weight Loss?",
        body:
          "This is the most important paper in the survodutide literature for anyone asking what the glucagon receptor adds, and no competitor page reviewed for this article mentions it.\n\nA causal mediation analysis of the phase 2 MASH trial, published in *Hepatology* in August 2026, took 170 participants with fibrosis stages F2–F3 who had paired baseline and end-of-treatment biopsies and asked how much of the treatment effect was mediated by weight reduction versus independent of it (Noureddin et al., PMID 42545725). The results:\n\n| Endpoint | Share of effect mediated by weight loss |\n|---|---|\n| Improvement in MASH without worsening fibrosis | 71.8% |\n| Resolution of MASH without worsening fibrosis | 66.7% |\n| **Improvement in fibrosis without worsening MASH** | **36.3%** |\n| MRI-PDFF (liver fat) | 58.2% |\n| FibroScan CAP (steatosis) | 77.4% |\n| AST | 16.5% |\n| Enhanced Liver Fibrosis score | 38.6% |\n\nRead the column, not the rows. Steatosis measures — how much fat is in the liver — are mostly explained by weight loss, 58% to 77%. Inflammatory and fibrotic measures are mostly *not*: the AST effect was only 16.5% attributable to weight, the fibrosis improvement only 36.3%. The investigators' own conclusion was that endpoints related to inflammation and fibrosis were predominantly weight-reduction-independent, and that this is suggestive of a direct glucagon receptor effect on the liver.\n\nThat is a hypothesis supported by a post-hoc mediation model in 170 people, not a demonstration. Mediation analysis is observational in structure even inside a randomised trial, and it cannot exclude that weight change and liver histology both respond to a third factor the investigators did not measure. But it is the only published evidence that separates the glucagon arm's contribution from ordinary caloric restriction, and it points in a direction that matters if the research question is hepatic rather than on the scale.",
      },
      {
        title: "What the Trials Never Measured on Body Composition",
        body:
          "State this plainly, because it is where competitor coverage of \"fat loss\" quietly overreaches: **no completed survodutide trial has reported fat mass, lean mass, or any body-composition endpoint.** No DXA substudy, no bioimpedance data, no strength or physical-function measurement in any randomised trial.\n\nThat absence is worth understanding rather than papering over. For tirzepatide, the composition question was answered by a 160-person DXA substudy of SURMOUNT-1, and the answer was that roughly 75% of the weight lost was fat and 25% lean mass — *in the placebo arm as well as the treated arms*. The ratio was a property of losing weight, not of the drug. Whether survodutide behaves the same way is unknown, because nobody has scanned anyone. The [tirzepatide fat loss results](/research/tirzepatide-fat-loss-results) walks through that substudy in detail and is the closest available analogue.\n\nA related absence: heart rate. The claim that survodutide is gentler on resting heart rate than retatrutide circulates widely and is a reasonable hypothesis — glucagon receptor agonism raises energy expenditure, and a rise in metabolic rate usually brings a rise in heart rate with it. But no survodutide trial abstract reports a heart-rate figure, and while SYNCHRONIZE-CVOT now provides reassurance on hard cardiovascular outcomes, it was not designed to characterise ambulatory heart rate. The claim remains a hypothesis with a plausible mechanism and no direct measurement behind it.\n\nFinally, and structurally: every figure on this page comes from a molecule manufactured to pharmaceutical specification and given under a clinical protocol. A lyophilised vial sold for laboratory research is a different article made to an unknown standard, with no trial result transferring to it. The only document describing a specific vial's contents is its certificate, and [how to read a COA](/research/how-to-read-a-coa) sets out which parts of that certificate carry information.",
      },
      {
        title: "The Number That Should Be on the Front of Every Page",
        body:
          "SYNCHRONIZE-CVOT was not a weight trial, but it produced the most honest tolerability figure survodutide has.\n\n| Measure (CVOT, median 22 months) | 3.6 mg | 6.0 mg | Placebo |\n|---|---|---|---|\n| Nausea | 48.0% | 49.0% | 12.1% |\n| Vomiting | 31.7% | 34.0% | 4.8% |\n| GI adverse events leading to discontinuation | **19.3%** | **20.8%** | **1.9%** |\n| Serious adverse events | 22.5% | 20.8% | 23.9% |\n| Fatal adverse events | 0.9% | 0.9% | 0.6% |\n\nAlmost exactly one in five participants stopped the drug because of a gastrointestinal effect. That is the cost side of the ledger, measured in 5,530 people over nearly two years, and it is not an artefact of a phase 2 escalation schedule. The serious and fatal adverse event rates were comparable across arms, so the signal is distress rather than danger — but a 10-fold difference in discontinuation is the thing a reader deciding anything actually needs to know, and the 18.7% headline does not contain it.\n\nThe two halves belong together. Survodutide produces substantial weight loss and substantial liver-fat reduction in randomised trials, and it does so at a tolerability cost that drove a fifth of participants in the largest trial to stop. Any page that prints the first and not the second is selling, not summarising. For the trial record on the compound itself, the [survodutide deep dive](/research/survodutide-deep-dive) covers the pharmacology and the phase 2 programme.",
      },
    ],
    faq: [
      {
        question: "How much weight did survodutide produce in its trials?",
        answer:
          "In SYNCHRONIZE-1, mean body weight fell 12.2% at 3.6 mg and 13.0% at 6.0 mg against 5.4% on placebo over 76 weeks, under the treatment-regimen estimand. The efficacy estimand for the same trial is 16.6% against 3.2%. The two are different questions about the same trial, not conflicting results.",
      },
      {
        question: "Did survodutide reduce body fat specifically?",
        answer:
          "No trial has measured body composition. There is no published DXA, fat-mass or lean-mass endpoint for survodutide anywhere. What has been measured is liver fat on MRI — 84.2% of treated participants achieved at least a 30% reduction against 24.3% on placebo at 48 weeks — which is a hepatic fat measure and not total body fat.",
      },
      {
        question: "Is the liver benefit just a consequence of weight loss?",
        answer:
          "Partly. A mediation analysis of the phase 2 MASH trial found that 66.7% to 71.8% of the MASH improvement was mediated by weight reduction, but only 36.3% of the fibrosis improvement was. Steatosis measures were 58% to 77% weight-mediated; inflammatory markers far less. That pattern suggests a direct glucagon receptor contribution to liver histology.",
      },
      {
        question: "Did survodutide increase cardiovascular risk?",
        answer:
          "No. SYNCHRONIZE-CVOT randomised 5,530 adults and found the five-point cardiovascular composite in 3.7% of survodutide participants against 4.1% on placebo, hazard ratio 0.89 (95% CI 0.67 to 1.18), meeting non-inferiority. The trial was designed to exclude harm, not to prove benefit.",
      },
      {
        question: "How many people stopped survodutide because of side effects?",
        answer:
          "In SYNCHRONIZE-CVOT, gastrointestinal adverse events led to discontinuation in 19.3% of the 3.6 mg group and 20.8% of the 6.0 mg group, against 1.9% on placebo. Nausea affected about 48% to 49% of treated participants versus 12.1% on placebo.",
      },
      {
        question: "Does survodutide affect resting heart rate?",
        answer:
          "It has not been measured in a published trial abstract. The claim that it is gentler on heart rate than retatrutide is a plausible hypothesis built on glucagon's effect on energy expenditure, but no survodutide trial reports a heart-rate endpoint, and SYNCHRONIZE-CVOT addressed hard cardiovascular outcomes rather than ambulatory heart rate.",
      },
    ],
    references: [
      "Bozkurt B, le Roux CW, Wharton S, et al. Cardiovascular outcomes with survodutide in adults with obesity at increased cardiovascular risk (SYNCHRONIZE-CVOT): a double-blind, randomised, placebo-controlled, phase 3 trial. Lancet. 2026 Dec 12;408(10572):2525-2539. doi:10.1016/S0140-6736(26)02140-9. PMID 43003106.",
      "le Roux CW, Wharton S, Startseva E, et al. Survodutide Once Weekly for the Treatment of Adults with Obesity (SYNCHRONIZE-1). N Engl J Med. 2026 Aug 20. doi:10.1056/NEJMoa2600751. PMID 42253238.",
      "Wharton S, le Roux CW, Startseva E, et al. Survodutide Once Weekly in Adults with Obesity and Type 2 Diabetes (SYNCHRONIZE-2). N Engl J Med. 2026 Dec 3. doi:10.1056/NEJMoa2607219. PMID 42820639.",
      "Kaplan LM, Startseva E, le Roux CW, et al. Survodutide in adults with obesity and metabolic dysfunction-associated steatotic liver disease: SYNCHRONIZE-MASLD, a randomized, double-blind, placebo-controlled phase 3 trial. Nat Med. 2026 Aug;32(8):2948-2958. doi:10.1038/s41591-026-04479-3. PMID 42252333.",
      "Noureddin M, Sanyal AJ, Bedossa P, et al. Weight reduction-dependent/-independent effects of survodutide on liver endpoints: Mediation analysis of a phase 2 trial in MASH. Hepatology. 2026 Aug 3. doi:10.1097/HEP.0000000000001825. PMID 42545725.",
      "le Roux CW, Steen O, Lucas KJ, et al. Glucagon and GLP-1 receptor dual agonist survodutide for obesity: a randomised, double-blind, placebo-controlled, dose-finding phase 2 trial. Lancet Diabetes Endocrinol. 2024 Mar. doi:10.1016/S2213-8587(23)00356-X. PMID 38330987. Correction: Lancet Diabetes Endocrinol. 2026 Feb. PMID 41421369.",
      "Compound identity verified against PubChem (CID 171378821): molecular formula C192H289N47O61, molecular weight 4,232 g/mol, CAS 2805997-46-8. Accessed 13 December 2026.",
      "Competitor pages reviewed for sourcing gaps: peptidedeck.com/peptides/survodutide; clinicalpeptide.org/library/survodutide/; and a further UK price-comparison page for the same compound. Read for coverage only. None cites SYNCHRONIZE-CVOT or the 2026 mediation analysis, and all three quote a phase 3 weight figure without naming its estimand. Every figure above is taken from the primary sources listed.",
    ],
  },
};
