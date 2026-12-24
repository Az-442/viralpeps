import type { ResearchPageContent } from "./research-content-hmg-price";

// appended by Class D queue DAY 4 (mazdutide, Lane A) — see class-d-article-queue.md
export const mazdutideFatLossResultsContent: Record<string, ResearchPageContent> = {
  "mazdutide-fat-loss-results": {
    slug: "mazdutide-fat-loss-results",
    compoundSlug: "mazdutide",
    pullQuote:
      "Search mazdutide fat loss and you will find a weight percentage. Not one mazdutide trial has published a fat-mass measurement. Every pound in every table is total body weight, and the fat-versus-lean split of it has never been reported.",
    quickInfo: [
      { label: "Class", value: "GLP-1R / GCGR dual agonist, lipidated oxyntomodulin analogue (IBI362, LY3305677)" },
      { label: "Formula / MW", value: "C207H317N45O65 · 4,476 g/mol (PubChem CID 167312357)" },
      { label: "CAS", value: "Not published — omitted deliberately" },
      { label: "Pivotal obesity trial", value: "GLORY-1, 610 adults in China, 48 weeks, NEJM 2025 (PMID 40421736)" },
      { label: "Highest published dose-response", value: "US phase 2, 16 mg, −18.1% at 32 weeks vs −0.9% placebo (PMID 42628555)" },
      { label: "Discontinuation for adverse events", value: "20% at 16 mg (US) vs 0.5% at 6 mg (GLORY-1)" },
      { label: "Body composition", value: "No published DXA fat-mass or lean-mass endpoint in any mazdutide trial" },
      { label: "UK status", value: "Not licensed in the UK; a research reagent, not a medicine" },
    ],
    sections: [
      {
        title: "\"Mazdutide Fat Loss\" Is a Phrase the Trials Never Used",
        body:
          "Nobody running the mazdutide programme has measured body fat. That sounds like a technicality until you look at what the trials actually weighed, because the gap between what these studies recorded and what the market sells them as has grown enormous.\n\nEvery mazdutide trial reports change in body weight, in kilograms or as a percentage of baseline. Weight is a single number covering muscle, fat, bone, organ mass and water. A bystander scale cannot tell a 10 kg reduction that is 90% fat from a 10 kg reduction that is 55% fat and 45% lean tissue, and the two mean very different things to a reader searching for fat loss specifically.\n\nThis page is about what mazdutide trials measured on the outcome people are actually looking for, and where they stop. The [mazdutide compound page](/compounds/mazdutide) carries receptor pharmacology, the trial programme in outline and current UK listings; the [head-to-head against semaglutide](/research/mazdutide-vs-semaglutide) covers the comparison question. This is the results side, and the first finding is the absence of a fat-mass endpoint.",
      },
      {
        title: "What the Best-Evidenced Trial Actually Recorded",
        body:
          "GLORY-1 is the registrational trial and the one almost every page cites (Ji et al., *NEJM*, 12 June 2025, PMID 40421736). It randomised 610 adults in China with a mean baseline weight of 87.2 kg and mean BMI 31.1, double-blind against placebo, to weekly mazdutide at 4 mg or 6 mg for 48 weeks, and its full figures already sit on the [mazdutide research guide](/research/mazdutide-research-guide) and the [comparison with semaglutide](/research/mazdutide-vs-semaglutide). Two structural facts about that trial matter more here than its headline percentage.\n\nThe first is that its **primary endpoint was week 32, not week 48**. Almost every page in this market quotes the week-48 figure as though it were the trial's result. It is a prespecified later timepoint, and the difference is not academic — week-32 numbers are lower because weight loss on this class is still accruing at that point.\n\nThe second is that GLORY-1 measured all prespecified cardiometabolic parameters — waist circumference, blood pressure, lipids, glucose, liver enzymes among them — and none of those is a fat measurement either. Waist circumference moves with visceral fat but also with posture, breathing phase and measurement technique; it is a proxy that a tape measure can produce, not a body-composition readout. No trial in the programme ran a DXA scan and published fat mass and lean mass as endpoints.",
      },
      {
        title: "The US Phase 2 Is the Result Most Pages Leave Out",
        body:
          "Two of the three highest-ranking pages on this term omit the only mazdutide trial run outside China, which is also the only one that pushed the dose well past what China approved.\n\nThat trial randomised 179 adults in the US without type 2 diabetes, at 24 centres, 3:2:3:3 to placebo or mazdutide 3–6 mg, 10 mg, or 16 mg weekly for 48 weeks, with a primary endpoint of percentage weight change at 32 weeks (Hsia et al., *Lancet Diabetes Endocrinol*, 2026;14(11):879–893, PMID 42628555). Mean age was 47.7 years and 66% of participants were female.\n\nAt 32 weeks, on the efficacy estimand, mean weight change came in at **−7.3% at 3–6 mg, −15.6% at 10 mg and −18.1% at 16 mg, against −0.9% on placebo**, with estimated treatment differences from −6.5% to −17.2% and p<0.0001 across every comparison. Further loss continued to 48 weeks.\n\nThree things about that result make it more useful than the Chinese trial for a reader outside China. The population is Western, so the baseline body size and dietary context are closer to a UK reader's. The dose range runs to 16 mg, which is 2.7 times the 6 mg dose GLORY-1 tested. And the placebo arm lost 0.9% at 32 weeks, which is a more honest floor than the flat starting point some tables imply.",
        table: {
          header: ["Trial", "Population", "Top dose", "Weight change at primary endpoint", "Estimand"],
          rows: [
            ["GLORY-1 (PMID 40421736)", "610 adults, China", "6 mg", "Reported at week 32 (primary) and week 48", "Efficacy"],
            ["GLORY-2 (PMID 42251595)", "461 adults with obesity, China, 16.1% with T2D", "9 mg", "Week 60", "Efficacy"],
            ["US phase 2 (PMID 42628555)", "179 adults, USA, no T2D", "16 mg", "−18.1% at 16 mg vs −0.9% placebo, week 32", "Efficacy (hypothetical)"],
            ["Phase 1b (PMID 36247927)", "Chinese adults, overweight/obesity", "10 mg", "12–16 weeks", "Descriptive"],
          ],
        },
      },
      {
        title: "Why the Discontinuation Rate Changes How You Read the Loss",
        body:
          "The number that makes the high-dose results legible is not the weight change. It is how many people stopped.\n\nIn the US phase 2, discontinuation of study treatment due to adverse events occurred most frequently in the 16 mg arm — **20%** — and those discontinuations were attributed primarily to gastrointestinal disorders. In GLORY-1, the same measure was 0.5% in the 6 mg arm and 1.5% in the 4 mg group, barely above the 1.0% recorded on placebo.\n\nRead together, those two figures describe a steep tolerability ceiling. Tripling the dose from 6 mg to 16 mg bought a substantially larger weight reduction and cost a forty-fold increase in the proportion of participants who could not continue. On a population basis that trade may still be worth making — a trial design question, not a reader's question. Individually it means the dose that produces the headline percentage is the dose a fifth of participants cannot stay on.\n\nThe estimand discipline that applies to every figure above is set out in full in our [guide to reading a certificate of analysis and trial reporting](/research/how-to-read-a-coa); briefly, an efficacy estimand models what happens if treatment is taken as intended, and a treatment-regimen estimand describes what actually befell the assigned population, dropouts included. All three mazdutide trials publish efficacy-estimand primary results. None of the pages this article reviewed says so.",
      },
      {
        title: "The Glucagon Arm Is the Claim, and the Fat Data Do Not Test It",
        body:
          "The mechanistic case for mazdutide specifically — as distinct from any GLP-1 agonist — is that its glucagon receptor agonism should raise energy expenditure rather than only suppress intake. Glucagon increases hepatic glucose output while promoting hepatic lipid oxidation, and in principle that is the difference between losing weight by eating less and losing weight by burning more.\n\nThat is a plausible hypothesis with supporting rodent and early-phase human data. It is not a demonstrated fat-partitioning effect in humans, because demonstrating it requires exactly the measurement nobody has made: fat mass and lean mass, separated, before and after.\n\nThe class-wide reason to care is well documented in the GLP-1 literature, where DXA substudies of other incretins have consistently shown that a meaningful fraction of total weight lost is lean tissue rather than fat. ViralPeps has covered that problem for the GLP-1 class elsewhere; the point here is narrower. If mazdutide's glucagon component preserved lean mass better than a pure GLP-1 agonist, that would be its most commercially valuable property, and the trial that would prove it has not been published. Any page promising that mazdutide spares muscle is making a claim the literature has not tested.\n\nOne further caution on the glucagon arm: it is also the most plausible explanation for a rise in resting heart rate. Mean heart-rate change was modest in GLORY-1, and the [user-report review](/research/mazdutide-user-reports) covers why that modest figure has not settled the anxiety around it.",
      },
      {
        title: "Where the Human Evidence Is Thin, and Where It Is Absent",
        body:
          "Thin is different from absent, and the mazdutide record contains both.\n\nThe population problem is the largest. GLORY-1 and GLORY-2 are Chinese trials. The US phase 2 is Western but enrolled 179 people with a mean age of 47.7 and no diabetes, at 32-week primary endpoint — a dose-finding study, not a registrational one. Roughly 1,250 people in total have been randomised to mazdutide across the published programme, which is small next to the tens of thousands behind semaglutide and tirzepatide.\n\nDuration is the second problem. The longest published follow-up is 60 weeks in GLORY-2. There is no mazdutide cardiovascular outcomes trial, and no trial following participants beyond roughly fourteen months. Nothing in the record answers what happens to weight, or to fat mass, after treatment stops — and in the incretin class historically that has been the least flattering interval.\n\nThe third absence is the one this page is about. There is no DXA body composition endpoint, no MRI-derived fat-volume endpoint outside the liver, and no published visceral-versus-subcutaneous fat comparison. A liver-fat claim circulates for mazdutide on some vendor pages without a citable publication attached; we could not locate one and have not repeated it.\n\nWhat the evidence does support is narrower and worth stating plainly: mazdutide produces dose-dependent total weight reduction in adults with obesity, the effect is demonstrated across two continents, and the ceiling is tolerability rather than efficacy.",
      },
      {
        title: "What This Means If You Are Reading for a Research Context",
        body:
          "Mazdutide is not licensed in the UK, is not an approved medicine anywhere outside China, and is sold here as a research reagent for laboratory use only. Nothing on this page is a dosing protocol or a suggestion that the trial results transfer to unsupervised use.\n\nFor a researcher, the practical consequences of the missing body-composition data are straightforward. Any study design intending to examine fat partitioning would need its own DXA or MRI-PDFF measurement, because the reference literature supplies none — which also means the study would have no published baseline to compare against beyond total weight. Any design examining the glucagon arm's energy-expenditure hypothesis would need indirect calorimetry, which none of the human trials reported.\n\nFor a reader, the useful discipline is to check which estimand a number comes from, which endpoint timepoint it belongs to, and whether it is weight or fat. On this compound, the third question usually has no answer, and a page that gives one without a citation is inferring it.",
      },
    ],
    faq: [
      {
        question: "Has mazdutide been shown to reduce body fat specifically?",
        answer:
          "No trial has published a body-fat measurement for mazdutide. GLORY-1, GLORY-2, the US phase 2 and the phase 1b trial all report total body weight change. Waist circumference was measured as a cardiometabolic parameter, but it is a tape-measure proxy rather than a body-composition readout. Treat any figure described as mazdutide fat loss as a weight figure until a DXA or imaging endpoint is published.",
      },
      {
        question: "What is the largest weight reduction recorded in a mazdutide trial?",
        answer:
          "The largest published figure in the trial record is from the US phase 2 at 16 mg, which reported −18.1% at 32 weeks on the efficacy estimand against −0.9% on placebo (PMID 42628555). GLORY-1 tested only 4 mg and 6 mg and GLORY-2 tested 9 mg. The 16 mg dose is not the dose approved in China, and it carried a 20% discontinuation rate for adverse events.",
      },
      {
        question: "Why do different pages quote different mazdutide weight-loss percentages?",
        answer:
          "Mostly because they are quoting different timepoints and different doses as though they were one result. GLORY-1's primary endpoint was week 32 with later data at week 48; GLORY-2 ran to 60 weeks at 9 mg; the US trial ran to 32 weeks across three dose levels. All of them also use an efficacy estimand, which models adherence rather than describing what happened to everyone assigned. A percentage without its trial, dose and timepoint attached cannot be compared with another percentage.",
      },
      {
        question: "Does mazdutide preserve muscle while losing fat?",
        answer:
          "There is no published evidence either way. The glucagon receptor arm is hypothesised to raise energy expenditure and could in principle improve fat partitioning, but lean-mass preservation can only be shown with a body-composition endpoint, and no mazdutide trial has reported one. Any claim that mazdutide spares lean tissue is a mechanistic inference, not a measured finding.",
      },
      {
        question: "Can I buy mazdutide in the UK?",
        answer:
          "Mazdutide is not licensed as a medicine in the UK. It appears in the UK research-reagent market and is listed by suppliers tracked on [our vendors directory](/vendors), where each listing states research-use-only status. ViralPeps compares listings and does not sell peptides, does not supply them, and does not issue certificates of analysis. Whether a given vial is what its label says is a question for the supplier's own documentation.",
      },
    ],
    references: [
      "Ji L, Jiang H, Bi Y, et al. Once-Weekly Mazdutide in Chinese Adults with Obesity or Overweight. N Engl J Med. 2025;392(22):2215-2225. PMID 40421736.",
      "Gao L, Jiang H, Cai H, et al. Treatment With 9-mg Mazdutide for Weight Reduction in Chinese Adults With Obesity: The GLORY-2 Randomized Clinical Trial. JAMA. 2026;336(5):377-388. PMID 42251595.",
      "Hsia SH, Bays HE, Billings LK, et al. Efficacy and safety of mazdutide in adults with obesity or overweight: a US-based, multicentre, phase 2, randomised, placebo-controlled clinical trial. Lancet Diabetes Endocrinol. 2026;14(11):879-893. PMID 42628555.",
      "Ji L, et al. Safety and efficacy of a GLP-1 and glucagon receptor dual agonist mazdutide (IBI362) 9 mg and 10 mg in Chinese adults with overweight or obesity: a randomised, placebo-controlled, multiple-ascending-dose phase 1b trial. EClinicalMedicine. 2022;54:101691. PMID 36247927.",
      "PubChem Compound CID 167312357 — mazdutide. Molecular formula C207H317N45O65, molecular weight 4,476 g/mol. Accessed 14 December 2026.",
    ],
  },
};
