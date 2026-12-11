import type { ResearchPageContent } from "./research-content-hmg-price";

// appended by Class D queue DAY 1 (2026-11-15, retatrutide, Lane A) — see class-d-article-queue.md
export const retatrutideFatLossResultsContent: Record<string, ResearchPageContent> = {
  "retatrutide-fat-loss-results": {
    slug: "retatrutide-fat-loss-results",
    compoundSlug: "retatrutide",
    pullQuote:
      "The number everyone quotes from the retatrutide phase 2 trial — 24.2% — is a 48-week figure. The trial's pre-specified primary endpoint was 24 weeks, and at 24 weeks the 12 mg arm had lost 17.5%. Both numbers are real. Only one of them was the thing the study was designed to measure.",
    quickInfo: [
      { label: "Class", value: "Triple GIP / GLP-1 / glucagon receptor agonist (investigational)" },
      { label: "Developer", value: "Eli Lilly (LY3437943)" },
      { label: "CAS / Formula", value: "2381089-83-2 · C221H342N46O68 · ~4731.42 g/mol" },
      { label: "Phase 2 obesity trial", value: "338 adults, 48 weeks, NEJM 2023 (PMID 37366315)" },
      { label: "Primary endpoint", value: "Percentage weight change at 24 weeks — not 48" },
      { label: "12 mg at 24 weeks", value: "−17.5% vs −1.6% placebo" },
      { label: "12 mg at 48 weeks", value: "−24.2% vs −2.1% placebo" },
      { label: "Status", value: "Unapproved in the UK; sold for laboratory research only" },
    ],
    sections: [
      {
        title: "The Number Everyone Quotes Was Not the Endpoint",
        body:
          "Search for retatrutide weight loss results and you will be told, within the first paragraph, that the drug produced 24.2% mean weight loss at 48 weeks. That figure is accurate. It is also not what the trial was built to measure, and the distinction is the most useful thing on this page.\n\nWhen Jastreboff and colleagues published the phase 2 obesity trial in *The New England Journal of Medicine* in August 2023, they pre-specified the **percentage change in body weight at 24 weeks** as the primary end point (PMID 37366315, NCT04881760). Weight change at 48 weeks, and the proportions of participants crossing 5%, 10% and 15% loss thresholds, were secondary end points. The trial ran to 48 weeks, and the 48-week number is the larger and more quotable one, so it is the one that travelled.\n\nAt 24 weeks the 12 mg arm had lost 17.5% of body weight against 1.6% on placebo. At 48 weeks the same arm had lost 24.2% against 2.1%. Read together, those two figures say something specific: the curve had not flattened at the point the trial was designed to judge success, and the additional eight points of loss came from doubling the treatment duration. That is a different claim from \\\"this drug causes 24% loss\\\", and it is the one the data actually supports.\n\nThis matters for anyone trying to understand what retatrutide does to fat mass, because the answer depends entirely on how long you ask the question for.",
      },
      {
        title: "What the Phase 2 Trial Actually Measured",
        body:
          "The trial enrolled 338 adults with a BMI of 30 or above, or a BMI between 27 and 30 with at least one weight-related condition. Randomisation was 2:1:1:1:1:2 and the design had seven arms — a placebo group, a 1 mg group, and then 4 mg and 8 mg groups that were each split by starting dose, plus a 12 mg arm. Just over half the participants were men (51.8%).\n\nThe starting-dose split is the detail almost nobody reports. The 4 mg and 8 mg arms each had two variants: one titrated up from 2 mg, one started at the full 4 mg. This was explicitly a tolerability experiment, and the published abstract says the gastrointestinal events were \\\"partially mitigated with a lower starting dose (2 mg vs. 4 mg).\\\" Partially is doing real work in that sentence. A slower titration helped; it did not eliminate the problem.\n\nThe dose-response at 48 weeks was steep and then flattened:\n\n| Arm | Weight change at 24 weeks | Weight change at 48 weeks |\n|---|---|---|\n| Placebo | −1.6% | −2.1% |\n| 1 mg | −7.2% | −8.7% |\n| 4 mg (combined) | −12.9% | −17.1% |\n| 8 mg (combined) | −17.3% | −22.8% |\n| 12 mg | −17.5% | −24.2% |\n\nNote the 24-week column: 8 mg and 12 mg are almost indistinguishable (−17.3% vs −17.5%). The separation at 48 weeks (−22.8% vs −24.2%) is modest. The curve between 8 mg and 12 mg is close to flat, while the curve between 4 mg and 8 mg is not.",
      },
      {
        title: "Responders, Not Averages — Where the Distribution Matters",
        body:
          "A mean weight loss figure conceals the shape of the population underneath it, and in obesity pharmacotherapy the shape is often more informative than the average. The phase 2 trial reported categorical response by arm at 48 weeks, and the numbers by dose are worth setting out in full because the top-arm-only habit hides the interesting part.\n\n| Arm | ≥5% loss | ≥10% loss | ≥15% loss |\n|---|---|---|---|\n| 4 mg | 92% | 75% | 60% |\n| 8 mg | 100% | 91% | 75% |\n| 12 mg | 100% | 93% | 83% |\n| Placebo | 27% | 9% | 2% |\n\nTwo things stand out. First, essentially everyone on 8 mg or 12 mg lost at least 10% of body weight — 91% and 93% respectively. That is a consistency of response that is unusual in this drug class and is arguably a more striking result than the 24.2% mean.\n\nSecond, the placebo arm lost weight too. Twenty-seven percent of placebo participants lost at least 5% of body weight over 48 weeks. That is the floor the trial was measuring against, and it is the reason the percentage-point difference rather than the raw percentage is the honest way to read the active arms. The 12 mg arm outperformed placebo by 22.1 percentage points at 48 weeks, not by 24.2.\n\nWhere the trial does not help is the question most readers arrive with: how much of that loss was fat and how much was lean mass? The phase 2 obesity trial did not report body-composition outcomes. The body-composition data for retatrutide comes from a separate substudy conducted in **people with type 2 diabetes** (Coskun et al., *Lancet Diabetes Endocrinol* 2025;13(8):674–684, PMID 40609566). That is a different population from the obesity trial, and the two results cannot be substituted for one another. Anyone who tells you the obesity trial showed a specific fat-to-lean ratio is telling you something the obesity trial did not measure.",
      },
      {
        title: "What the Glucagon Arm Is Supposed to Do — and What Was Measured",
        body:
          "Retatrutide is a triple agonist: it activates the GIP, GLP-1 and glucagon receptors. Semaglutide hits one of those; tirzepatide hits two. The third receptor is the entire mechanistic premise of the molecule, and it is worth being precise about what is established and what is hypothesis.\n\nGLP-1 and GIP receptor agonism act principally on the intake side of the energy balance equation — slowed gastric emptying, altered central satiety signalling, glucose-dependent insulin release. Glucagon receptor agonism is proposed to act on the expenditure side, raising resting energy expenditure and increasing hepatic fat oxidation. Adding a receptor that increases energy out to two receptors that decrease energy in is an elegant argument, and it is the argument Eli Lilly has been making since the molecule entered development.\n\nWhat the phase 2 obesity trial measured was weight. It did not report indirect calorimetry, resting energy expenditure, or fat oxidation rates. The glucagon contribution is therefore a mechanistic inference from the receptor pharmacology plus the weight-loss magnitude, not a direct measurement of increased energy expenditure in the obesity cohort. Other trials in the programme have looked at liver fat by imaging, and the phase 2 type 2 diabetes trial examined glycaemic and lipid endpoints, but the specific claim that retatrutide raises human energy expenditure is not a published outcome of the obesity trial.\n\nThis is the standard gap between a receptor-target rationale and a measured physiological effect, and it is not unique to retatrutide. It is worth knowing which side of that line each claim sits on. The [retatrutide compound page](/compounds/retatrutide) carries the receptor pharmacology in more detail, and the [retatrutide vs tirzepatide comparison](/research/retatrutide-vs-tirzepatide) sets out where the double and triple agonists diverge.",
      },
      {
        title: "Tolerability: The Dose-Limiting Finding Nobody Puts in the Headline",
        body:
          "The most common adverse events in the retatrutide groups were gastrointestinal — nausea, diarrhoea, vomiting, constipation — and they were dose-related. The abstract describes them as mostly mild to moderate in severity. That characterisation is accurate and it is also the standard phrasing in this literature, so it repays a closer read.\n\nDose-related means the thing that produces the larger weight-loss figure is also the thing that produces more nausea. The 8 mg and 12 mg arms were close on weight at 24 weeks and separated by only 1.4 points at 48 weeks, but the adverse-event burden climbed with dose. That is a narrow margin to buy for the extra effect, and it is the reason the dose-response curve above matters more than the headline percentage.\n\nThere is a second finding that is easy to miss and is genuinely unusual. Heart rate increased in a dose-dependent manner, peaked at 24 weeks, and then **declined** thereafter. Most incretin therapies produce a small, sustained heart-rate elevation. A rise that peaks at the primary-endpoint timepoint and then subsides is a different pattern, and the trial does not fully explain it. Anyone summarising retatrutide's cardiovascular profile from this trial should note that the trial was not powered for cardiovascular outcomes and did not report them.\n\nPhase 3 data have since been published — the TRIUMPH-1 trial in *NEJM* on 5 November 2026 (PMID 42814954) — and the phase 3 tolerability picture is broadly consistent with phase 2, at larger scale and across populations that include people with type 2 diabetes and established cardiovascular disease. Phase 3 reporting is not regulatory approval, and retatrutide remains unlicensed in the UK.",
      },
      {
        title: "How to Read the Results You Will Find Elsewhere",
        body:
          "Retatrutide is the most-covered unapproved molecule in this category, and the coverage is uneven in predictable ways. Four checks will separate a careful summary from a recycled one.\n\n**Check which endpoint is being quoted.** A page that says \\\"24.2% at 48 weeks\\\" without noting that the primary endpoint was 24 weeks has given you a real number with the wrong framing. The 48-week figure is a secondary endpoint from an extended follow-up period, and it is a legitimate result — it just is not what the trial was designed to test.\n\n**Check whether the trial arms are being compared across populations.** Phase 3 included a trial in people with type 2 diabetes (TRIUMPH-2) and a trial in people with severe obesity and established heart disease (TRIUMPH-3). Type 2 diabetes reliably blunts weight loss on every incretin studied, so a side-by-side table of 28.3%, 20.8% and 22.6% is a table of three different populations, not three different doses of the same effect.\n\n**Check whether body composition is being attributed to the right trial.** As above: the obesity trial did not measure fat versus lean mass. The substudy that did was in type 2 diabetes.\n\n**Check whether a research-grade vial is being described in the language of the pharmaceutical.** The molecule in the trials was manufactured by Eli Lilly to pharmaceutical specification under a clinical trial protocol. A 10 mg vial sold as retatrutide for laboratory research is a reagent of unknown purity made by an unspecified process. Those are not the same material, and no result from the trial transfers to the vial. If you are assessing a supplier, the certificate of analysis is the only document that speaks to what is actually in the container — the [guide to reading a COA](/research/how-to-read-a-coa) sets out what to look for and which claims on a certificate are meaningful versus decorative.",
      },
      {
        title: "Where the Evidence Stops",
        body:
          "The phase 2 obesity trial is a well-designed, double-blind, placebo-controlled study of 338 people over 48 weeks. It is not a large trial, it is not powered for safety outcomes, and it enrolled a population that was predominantly without diabetes. Its 24-week primary endpoint was met with a large effect. The 48-week secondary results continued the trend.\n\nWhat it did not establish: whether the weight loss is durable after treatment stops, whether the fat-to-lean ratio is favourable in people without diabetes, whether the glucagon arm produces the energy-expenditure effect that the mechanism predicts, and whether any of it translates into reduced cardiovascular events. The TRIUMPH programme has begun to answer some of those questions at phase 3 scale, and the answers are still being published.\n\nFor a research reagent sold in the UK, none of the clinical data is a statement about the product in the vial. It is a statement about a molecule that was administered under supervision to a defined population in a controlled trial. The distance between those two things is the entire reason this site links out rather than sells. If you want the UK price picture for research-grade retatrutide, the [supplier comparison](/compounds/retatrutide) lists what is currently offered and at what price per milligram; for the related incretin comparison, see [retatrutide vs semaglutide](/research/retatrutide-vs-semaglutide).",
      },
    ],
    faq: [
      {
        question: "How much weight loss did retatrutide produce in its phase 2 trial?",
        answer:
          "The 12 mg arm lost a mean 17.5% of body weight at 24 weeks, which was the trial's primary endpoint, and 24.2% at 48 weeks, which was a secondary endpoint. Placebo participants lost 1.6% and 2.1% at the same timepoints. The 48-week figure is the one most commonly quoted but was not the pre-specified primary outcome.",
      },
      {
        question: "Did the retatrutide trial measure fat mass versus lean mass?",
        answer:
          "The phase 2 obesity trial did not report body-composition outcomes. Body-composition data for retatrutide come from a separate substudy in people with type 2 diabetes, published in Lancet Diabetes & Endocrinology in 2025 (PMID 40609566). Because the populations differ, the substudy results cannot be attributed to the obesity trial.",
      },
      {
        question: "Why is the glucagon receptor considered important for fat loss?",
        answer:
          "Glucagon receptor agonism is proposed to increase energy expenditure and hepatic fat oxidation, acting on the output side of energy balance rather than the intake side addressed by GLP-1 and GIP. That is a mechanistic rationale, not a direct measurement — the phase 2 obesity trial measured weight change, not resting energy expenditure or fat oxidation rates.",
      },
      {
        question: "What were the main side effects in the trial?",
        answer:
          "Gastrointestinal events — nausea, diarrhoea, vomiting and constipation — were the most common and were dose-related, described in the published abstract as mostly mild to moderate and partially mitigated by starting at a lower dose. Heart rate rose in a dose-dependent manner, peaked at about 24 weeks, and declined thereafter.",
      },
    ],
    references: [
      "Jastreboff AM, Kaplan LM, Frías JP, et al. Triple-Hormone-Receptor Agonist Retatrutide for Obesity — A Phase 2 Trial. N Engl J Med. 2023;389(6):514-526. doi:10.1056/NEJMoa2301972. PMID 37366315.",
      "Jastreboff AM, Kaplan LM, Davies MJ, et al. Retatrutide, a Triple Hormone Receptor Agonist, for Treatment of Obesity (TRIUMPH-1). N Engl J Med. 2026;395(18):1781-1793. doi:10.1056/NEJMoa2604169. PMID 42814954.",
      "Rosenstock J, Frias J, Jastreboff AM, et al. Retatrutide, a GIP, GLP-1 and glucagon receptor agonist, for people with type 2 diabetes: a randomised, double-blind, placebo and active-controlled, parallel-group, phase 2 trial conducted in the USA. Lancet. 2023;402(10401):529-544. doi:10.1016/S0140-6736(23)01053-X. PMID 37385280.",
      "Coskun T, Wu Q, Schloot NC, et al. Effects of retatrutide on body composition in people with type 2 diabetes: a substudy of a phase 2, double-blind, parallel-group, placebo-controlled, randomised trial. Lancet Diabetes Endocrinol. 2025;13(8):674-684. doi:10.1016/S2213-8587(25)00092-0. PMID 40609566.",
      "Compound identity verified against PubChem (CID 171934787): molecular formula C221H342N46O68, molecular weight 4731; CAS 2381089-83-2. Accessed 11 December 2026.",
      "Competitor pages reviewed for this article: drugs.com/retatrutide.html; new-u.io/blog/retatrutide-weight-loss-percentage-results; gethealthspan.com/research/article/retatrutide-weight-loss-results-kfkj (the last redirects to unrelated content as of 11 December 2026). Read for coverage and checked against the primary sources above; the endpoint framing error described in this article recurs across the first two.",
    ],
  },
};
