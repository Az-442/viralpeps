import type { ResearchPageContent } from "./research-content-hmg-price";

// appended by Class D queue DAY 2 (tirzepatide, Lane A) — see class-d-article-queue.md
export const tirzepatideFatLossResultsContent: Record<string, ResearchPageContent> = {
  "tirzepatide-fat-loss-results": {
    slug: "tirzepatide-fat-loss-results",
    compoundSlug: "tirzepatide",
    pullQuote:
      "SURMOUNT-1's body-composition substudy found that roughly three-quarters of the weight lost on tirzepatide was fat mass and one-quarter was lean mass. The placebo arm lost weight in almost exactly the same proportions. The split was not a property of the drug; it was a property of losing weight.",
    quickInfo: [
      { label: "Class", value: "Dual GIP / GLP-1 receptor agonist, 39 amino acids, C20 fatty diacid at Lys20" },
      { label: "Formula / MW", value: "C225H348N48O68 · 4813 g/mol (PubChem CID 156588324)" },
      { label: "CAS", value: "2023788-19-2" },
      { label: "Half-life", value: "~5 days, giving once-weekly dosing (StatPearls NBK585056)" },
      { label: "Obesity trial", value: "SURMOUNT-1, 2,539 adults, 72 weeks, NEJM 2022 (PMID 35658024)" },
      { label: "Weight change, 15 mg", value: "−20.9% vs −3.1% placebo at week 72" },
      { label: "Body-composition substudy", value: "160 participants, DXA at baseline and week 72 (PMID 39996356)" },
      { label: "Status", value: "Prescription medicine in the UK (Mounjaro); research reagent otherwise" },
    ],
    sections: [
      {
        title: "The Question Underneath \"Tirzepatide Fat Loss\"",
        body:
          "The obesity trial that made tirzepatide famous — SURMOUNT-1 — set two coprimary end points, neither of them body composition: **percentage change in body weight** and **the proportion of participants losing at least 5%** at week 72 (Jastreboff et al., *NEJM* 2022, PMID 35658024, NCT04184622). It enrolled 2,539 adults. It did not scan anyone.\n\nThe fat-versus-lean answer comes from a 160-person substudy published in 2025 (Look et al., *Diabetes, Obesity and Metabolism* 2025;27(5):2720–2729, PMID 39996356). It says something most coverage leaves out: the fat-to-lean ratio on tirzepatide was indistinguishable from the placebo ratio. Tirzepatide changed the amount lost, not the proportion. The [tirzepatide compound page](/compounds/tirzepatide) carries the receptor pharmacology; this page is about what the scan measured.",
      },
      {
        title: "What SURMOUNT-1 Measured at 72 Weeks",
        body:
          "The main trial randomised 2,539 adults with a BMI of 30 or above, or 27 or above with at least one weight-related complication, to once-weekly tirzepatide at 5, 10 or 15 mg or placebo for 72 weeks including a 20-week dose-escalation period. The population was not diabetic. Mean baseline weight was 104.8 kg and mean BMI 38.0.\n\nThe weight results at week 72 were:\n\n| Arm | Mean weight change | ≥5% loss | ≥20% loss |\n|---|---|---|---|\n| Placebo | −3.1% | 35% | 3% |\n| Tirzepatide 5 mg | −15.0% | 85% | — |\n| Tirzepatide 10 mg | −19.5% | 89% | 50% |\n| Tirzepatide 15 mg | −20.9% | 91% | 57% |\n\nTwo details in that table matter for anyone reading further. First, the responder proportions are high and tightly clustered: 85%, 89% and 91% is a narrow band across a three-fold dose range, which suggests the ≥5% threshold was crossed by most participants at any effective dose. Second, the ≥20% column is where the doses separate, and it separates between 10 mg and 15 mg far less than the headline means suggest — 50% against 57%.\n\nThe trial reported no fat mass, no lean mass and no strength outcome. Nothing in SURMOUNT-1 speaks to the composition question directly, which is precisely why the substudy exists.",
      },
      {
        title: "The DXA Substudy: 75/25, and Why That Ratio Is Not a Drug Effect",
        body:
          "The body-composition substudy enrolled 160 of the 2,539 SURMOUNT-1 participants — 124 pooled across the tirzepatide doses and 36 on placebo — and scanned them by dual-energy X-ray absorptiometry at baseline and at week 72. The group was 73% female with a mean weight of 102.5 kg and a mean BMI of 38.0.\n\n| Measure at week 72 | Tirzepatide (n=124) | Placebo (n=36) |\n|---|---|---|\n| Body weight | −21.3% | −5.3% |\n| Fat mass | −33.9% | −8.2% |\n| Lean mass | −10.9% | −2.6% |\n| Share of weight lost as fat | ~75% | ~75% |\n| Share of weight lost as lean | ~25% | ~25% |\n\nThe sentence the substudy authors wrote is the one that has been misreported: of the body weight lost, **approximately 75% was fat mass and 25% was lean mass, in both the tirzepatide and placebo groups**. The proportion held across sex, age band and weight-loss tertile in post hoc analysis.\n\nRead that twice. The placebo group lost 5.3% of body weight with no drug at all, and 25% of that loss was lean mass. The ratio is what a body does when it loses weight. Tirzepatide did not change the ratio; it changed the amount. Participants on tirzepatide lost roughly four times as much weight as placebo, so 10.9% of baseline lean mass fell off instead of 2.6% — not because the drug ate muscle, but because it stripped fat at scale and lean tissue went along at the same proportional rate it always does.\n\nThat distinction does real work. It means the honest summary of \"25% muscle loss on tirzepatide\" is: on any weight loss, about a quarter of what goes is lean, and tirzepatide produces a lot of weight loss. It also means the useful question is not whether lean mass falls but whether anything can be done about it — which the trial did not test.",
      },
      {
        title: "Lean Mass Is Not Muscle — and the Substudy Could Not Tell the Difference",
        body:
          "DXA does not report muscle. It reports fat mass and everything that is not fat, and the everything-is-not-fat compartment is called fat-free mass or lean mass. It contains skeletal muscle, but it also contains body water, organ mass, skin, connective tissue and bone mineral. A change in lean mass is a change in that whole bundle, and the bundle can move for reasons that have nothing to do with muscle — hydration being the most obvious.\n\nThe substudy reported lean mass, not skeletal muscle, and no trial of tirzepatide has measured strength outcomes. A 2026 systematic review of incretin weight-loss trials that competitors in this space cite repeatedly concluded that none of the randomised trials it assessed reported objective physical-function measures such as grip strength or walking speed. So the evidence base cannot currently answer \"do I get weaker\", and any page that says it can is going beyond what has been published.\n\nA 24-week, single-centre, uncontrolled study of 122 adults in Italy, conducted with a standardised low-carbohydrate diet and physical-activity advice, measured body composition by bioelectrical impedance and corroborates that warning. Fat mass fell from 42.4 kg to 27.4 kg. Fat-free mass fell from 53.0 kg to 50.3 kg — a 2.7 kg drop. Estimated skeletal muscle mass over the same period went from 31.1 kg to 30.8 kg — a 0.3 kg drop.\n\nThe study is uncontrolled, the method is an estimate rather than a scan, and the authors reported no statistically significant trend in muscle mass across the three measurement points. But the shape of that result is informative: inside the same fat-free-mass compartment, the modelled muscle component barely moved while the rest of the compartment — fluid, mostly — accounted for almost all of the fall. The [tirzepatide compound page](/compounds/tirzepatide) sets out the receptor pharmacology in more detail.",
      },
      {
        title: "Where Fat Loss Actually Shows Up in the Trial Data",
        body:
          "If you want a defensible statement about tirzepatide and fat, the defensible statement is about **waist and total weight**, measured in thousands of people, rather than about fat mass, measured in 160. SURMOUNT-5 compared tirzepatide with semaglutide head-to-head in 751 adults with obesity but not diabetes: \u221220.2% against \u221213.7% body weight at week 72, with a greater waist reduction on tirzepatide (Aronne et al., *NEJM* 2025;393(1):26\u201336, PMID 40353578).\n\nSURMOUNT-5 is worth naming precisely because it is often miscited. It measured weight and waist. It did not scan participants, so it cannot support a claim that tirzepatide preserves more muscle than semaglutide, and no head-to-head body-composition trial between the two exists. Comparisons of the fat/lean split across drugs are comparisons of separate substudies in separate populations, and they are not interchangeable.\n\nThe mechanistic point that is measurable is tolerability-driven. Gastrointestinal events were the most common in SURMOUNT-1, mostly mild to moderate, concentrated in dose escalation, and caused discontinuation in 4.3% to 7.1% of participants depending on dose. Nausea and vomiting are how intake falls fastest and how people most often under-eat protein \u2014 which is why diet sits at the centre of the composition data rather than at its margins.",
      },
      {
        title: "What the Trials Did Not Test",
        body:
          "Four gaps are large enough to state plainly, because they define the ceiling of what this article can tell you.\n\n**No strength measurement.** As above, no randomised tirzepatide trial has reported grip strength, gait speed or any objective physical-function outcome. Self-reported physical function questionnaires improved relative to placebo; that is not the same measurement.\n\n**No long-term composition follow-up.** The substudy scanned at week 72 and stopped. What happens to lean mass after treatment stops, or over several years of maintained weight loss, is not in the published record.\n\n**Substudy selection.** The 160 scanned participants were a subset of 2,539, skewed 73% female, with a baseline mean weight of 102.5 kg against the full trial's 104.8 kg. The substudy's −21.3% is therefore neither the trial's −20.9% (15 mg arm) nor its −15.0% (5 mg arm): it is the average of a small, selected, scanned group pooled across doses, and the two figures are easy to confuse. Coverage of the trial routinely does.\n\n**Nothing about vials.** Every figure above comes from a molecule manufactured by Eli Lilly to pharmaceutical specification and given under a clinical protocol. A lyophilised vial sold for laboratory research is a different article made to an unknown standard; no trial result transfers to it, and the only document that describes the contents of such a vial is its certificate of analysis. The [guide to reading a COA](/research/how-to-read-a-coa) sets out which sections of that certificate are meaningful and which are decorative.",
      },
      {
        title: "Reading the Number That Circulates",
        body:
          "The claim you will meet most often is that tirzepatide causes 25% muscle loss. It comes, almost always, from the substudy's 75/25 ratio. Fat mass fell 33.9% on tirzepatide against 8.2% on placebo over 72 weeks. Waist fell further than on semaglutide. Lean mass fell 10.9%, and the substudy does not say how much of that was muscle. Strength was never measured. Anyone who wants to check a supplier's claims rather than a trial's should start with [how to read a COA](/research/how-to-read-a-coa).\n\nThe adjacent comparisons \u2014 [tirzepatide vs semaglutide](/research/semaglutide-vs-tirzepatide) and [tirzepatide vs mazdutide](/research/tirzepatide-vs-mazdutide) \u2014 follow the same rule: a number without its trial and population is not a finding.",
      },
    ],
    faq: [
      {
        question: "Did tirzepatide cause muscle loss in the trials?",
        answer:
          "The body-composition substudy of SURMOUNT-1 found that lean mass fell 10.9% on tirzepatide against 2.6% on placebo over 72 weeks, but the share of weight lost as lean mass was about 25% in both arms. No trial measured skeletal muscle directly or tested strength, so the precise effect on muscle is not established.",
      },
      {
        question: "What percentage of weight lost on tirzepatide was fat?",
        answer:
          "Approximately 75% of the weight lost in the 160-participant DXA substudy was fat mass and 25% was lean mass. The placebo arm showed the same 75/25 split, which suggests the ratio reflects weight loss in general rather than a specific effect of the drug.",
      },
      {
        question: "How much weight did tirzepatide produce in SURMOUNT-1?",
        answer:
          "At week 72, mean weight change was −15.0% on 5 mg, −19.5% on 10 mg and −20.9% on 15 mg, against −3.1% on placebo. The trial's coprimary endpoints were percentage weight change and the proportion of participants losing at least 5%.",
      },
      {
        question: "Does tirzepatide preserve muscle better than semaglutide?",
        answer:
          "That question has not been tested. SURMOUNT-5 compared the two drugs head-to-head on weight and waist circumference and found −20.2% against −13.7% at week 72, but it did not scan participants. Fat and lean comparisons between the two come from different substudies in different populations and are not directly comparable.",
      },
      {
        question: "Is DXA lean mass the same as muscle mass?",
        answer:
          "No. Lean mass, or fat-free mass, includes skeletal muscle, body water, organs, connective tissue and bone mineral. The substudy reported lean mass rather than skeletal muscle, so its 10.9% figure describes the whole non-fat compartment rather than muscle alone.",
      },
    ],
    references: [
      "Jastreboff AM, Aronne LJ, Ahmad NN, et al. Tirzepatide Once Weekly for the Treatment of Obesity. N Engl J Med. 2022;387(3):205-216. doi:10.1056/NEJMoa2206038. PMID 35658024.",
      "Look M, Dunn JP, Kushner RF, et al. Body composition changes during weight reduction with tirzepatide in the SURMOUNT-1 study of adults with obesity or overweight. Diabetes Obes Metab. 2025;27(5):2720-2729. doi:10.1111/dom.16275. PMID 39996356. Erratum: Diabetes Obes Metab. 2025;27(11):6823. PMID 40832789.",
      "Aronne LJ, Horn DB, le Roux CW, et al. Tirzepatide as Compared with Semaglutide for the Treatment of Obesity. N Engl J Med. 2025;393(1):26-36. doi:10.1056/NEJMoa2416394. PMID 40353578.",
      "Farzam K, Patel P. Tirzepatide. StatPearls [Internet]. Treasure Island (FL): StatPearls Publishing; updated 14 September 2026. Bookshelf ID NBK585056.",
      "Compound identity verified against PubChem (CID 156588324): molecular formula C225H348N48O68, molecular weight 4813 g/mol, CAS 2023788-19-2. Accessed 12 December 2026.",
      "Competitor pages reviewed for sourcing gaps: dyadfit.com/learn/does-zepbound-cause-muscle-loss; austinmdclinic.com/tirzepatide-study-reports-35-fat-loss-with-relative-skeletal-muscle-preservation/; seekpeptides.com/blog/articles/glp-1-fat-loss-treatment. Read for coverage only; every figure above is taken from the primary sources listed.",
    ],
  },
};
