import type { ResearchPageContent } from "./research-content-hmg-price";

// appended by Class D queue DAY 7 (selank, Lane A) — see class-d-article-queue.md
export const selankStressBenefitsContent: Record<string, ResearchPageContent> = {
  "selank-stress-benefits": {
    slug: "selank-stress-benefits",
    compoundSlug: "selank",
    pullQuote:
      "Selank's stress evidence rests on two Russian comparator studies — 62 patients against medazepam, 70 patients as a phenazepam add-on — and a rat frontal-cortex gene panel where 45 of 84 neurotransmission genes moved at one hour. There is no placebo-controlled trial and no trial in healthy adults.",
    quickInfo: [
      { label: "Class", value: "Synthetic heptapeptide — tuftsin analogue, Thr-Lys-Pro-Arg-Pro-Gly-Pro" },
      { label: "Identity", value: "C33H57N11O9 · 751.9 g/mol · PubChem CID 11765600" },
      { label: "Reported CAS", value: "129954-34-3 (vendor-registry claim, not re-verified here)" },
      { label: "Largest human study", value: "62 GAD/neurasthenia patients, selank vs medazepam (PMID 18454096)" },
      { label: "Second human study", value: "60 patients, selank vs phenazepam — effect persisted one week after last dose (PMID 25176261)" },
      { label: "Add-on study", value: "70 patients, 30 phenazepam monotherapy vs 40 selank + phenazepam (PMID 26356395)" },
      { label: "Gene panel", value: "45 of 84 genes changed at 1 h, 22 at 3 h — rat frontal cortex, 300 µg/kg (PMID 26924987)" },
      { label: "Placebo-controlled trial", value: "None found on PubMed" },
      { label: "UK status", value: "Not licensed; a research reagent, not a medicine" },
    ],
    sections: [
      {
        title: "What \"Selank Stress Benefits\" Comes From",
        body:
          "Search for Selank stress benefits and you will be shown a peptide that calms you without sedation, without tolerance and without dependence. What is rarely attached to that claim is a study count: two Russian comparator studies in diagnosed patients, one add-on study, and a series of rat gene-expression experiments. There is no placebo-controlled trial.\n\nThat is not a contrarian position. It is what a PubMed search for \"selank\" returns when you open the records. The two human papers that are actually about anxiety are Zozulia et al. 2008 (n=62, selank against **medazepam**, PMID 18454096) and Medvedev et al. 2014 (n=60, selank against **phenazepam**, PMID 25176261). They are different drugs, different populations and different designs, and almost every page that sells Selank merges them into one vague \"compared favourably to benzodiazepines\". This page separates them.\n\nThe [Selank compound page](/compounds/selank) carries the pharmacology and identity. This article is about what the stress and anxiety evidence actually measured, in what order it exists, and what the literature does not show.",
      },
      {
        title: "The Molecule and the Mechanism Before Any Benefit Claim",
        body:
          "Selank is a synthetic heptapeptide with the sequence Thr-Lys-Pro-Arg-Pro-Gly-Pro — the endogenous immunomodulatory tetrapeptide tuftsin (TKPR), extended at the C-terminus by a Pro-Gly-Pro tail. PubChem CID 11765600 gives the formula C33H57N11O9 and a molecular weight of **751.9 g/mol**. That number is worth quoting because one widely-read vendor guide puts it at \"approximately 863 Da\", which is wrong by more than 100 Da.\n\nThe mechanism claim that carries the stress literature is GABAergic, but not in the way a benzodiazepine does it. A radioligand-binding study (PMID 30255741, *Protein and Peptide Letters*, 2018) measured Selank as a **positive allosteric modulator** at [³H]GABA binding — it changes how the receptor responds to GABA rather than competing for the agonist site — and reported that Selank can block the modulatory activity of diazepam and olanzapine, with an effect that is not cumulative with either.\n\nThat is a plausible mechanism with a real assay behind it. It is also where the distinction between a mechanism and a benefit starts to matter: a peptide that shifts receptor binding in a membrane preparation is not the same object as a patient's Hamilton Anxiety score. The [reconstitution guide](/research/peptide-reconstitution-guide) covers the handling side of this compound, and the [certificate guide](/research/how-to-read-a-coa) covers what a supplier document should actually say about it.",
      },
      {
        title: "The 2008 Trial: 62 Patients, and a Benzodiazepine Comparator, Not a Placebo",
        body:
          "The study every vendor page is reaching for is Zozulia, Neznamov and colleagues, *Zhurnal Nevrologii i Psikhiatrii*, 2008 (PMID 18454096). **Sixty-two patients** with generalised anxiety disorder and neurasthenia: **30 received Selank, 32 received medazepam**. State was rated on the Hamilton and Zung scales and the CGI, and serum enkephalin half-life was measured.\n\nThe abstract's own conclusion is narrow and worth quoting precisely: the anxiolytic effects of both drugs were similar, but Selank had additional antiasthenic and psychostimulant effects. That is an equivalence claim against an active comparator in a small population — not superiority, and not a placebo comparison. It also means the study cannot separate whether Selank's effect on the anxiety score was smaller than, larger than, or the same as what a placebo arm would have produced. There is no placebo arm named in the abstract.\n\nThe biochemical finding is the part that gets repeated without the context. Patients had a decreased leu-enkephalin half-life in serum that correlated with disease duration, symptom severity and autonomic disorders. On Selank the half-life increased, **mainly in the GAD subgroup**. That is an observation about a blood enzyme measure correlated with clinical scores, not a cognitive or emotional outcome, and the abstract's wording — \"stronger positive correlations\" — is not a claim of mediation. The mechanism line that follows, that Selank inhibits enkephalin-degrading enzymes in serum, traces to a 2001 paper (PMID 11443939) on both Semax and Selank, not to this trial.",
      },
      {
        title: "The 2014 and 2015 Studies: Phenazepam, and What Add-On Actually Showed",
        body:
          "Two later Medvedev et al. papers are the human evidence nobody quotes, and they are the only ones that support the specific claim that Selank has a favourable side-effect profile.\n\nThe first, 2014 (PMID 25176261), is a comparator study in **60 patients** with phobic-anxiety and somatoform disorders (ICD-10 F40.2-9, F41.1-9, F45.0-1). Selank was compared to **phenazepam** — a different benzodiazepine from the 2008 trial's medazepam — and the abstract reports a pronounced anxiolytic effect with a mild nootropic effect, a positive impact on quality of life, and one detail that appears on no vendor page: **the anxiolytic effect lasted for a week after the last dose**. That is the closest thing in the human literature to a persistence claim, and it comes from a 60-patient comparison with no placebo arm.\n\nThe second, 2015 (PMID 26356395), is the methodologically strongest of the three and is not a head-to-head. **Seventy patients** were allocated to **30 on phenazepam monotherapy** and **40 on Selank plus phenazepam**. Assessment used the HDRS, CGI and Spielberger scales, the UKU side-effect scale, Stroop and verbal-fluency tests, and the SF-36 quality-of-life instrument. The reported result was that the Selank add-on group showed an earlier HDRS response and a **reduction in phenazepam's undesirable side-effects** during treatment and after the tranquilliser was withdrawn — the list is specific: attention and memory impairment, asthenia, sedation, increased sleep duration, sexual disturbance, emotional indifference and orthostatism.\n\nThat is the real source of the \"clean profile\" claim, and it is a very different finding from the one being repeated. It does not show Selank works as an anxiolytic. It shows a peptide-plus-benzodiazepine combination in 40 patients had fewer benzodiazepine side-effects than 30 patients on the benzodiazepine alone — in a Russian-language report of an add-on design, unblinded.",

      },
      {
        title: "The Rat Gene Panel: 45 of 84 Genes at One Hour",
        body:
          "The mechanistic detail that gets garbled most often is the transcriptomic work. The paper to read is Volkova et al., *Frontiers in Pharmacology*, 2016 (PMID 26924987): **84 neurotransmission-related genes** measured in **rat frontal cortex** by real-time PCR at 1 hour and 3 hours after a 300 µg/kg dose of Selank or GABA.\n\nThe counts are the point. **45 genes changed expression at 1 hour**, falling to **22 genes at 3 hours**, and the changes in the Selank group correlated positively with the changes in the GABA group. The authors' conclusion is that Selank has complex effects on nerve cells and that one possible mechanism is **allosteric modulation of the GABAergic system** — consistent with the 2018 binding study above.\n\nWhat this is: a gene-expression panel in rat frontal cortex, at a single animal dose, measured at two time points. What it is not: a human anxiety outcome, a cortical measurement in a living human, or a demonstration that any of those 45 genes produces a behavioural effect. One of the competitor guides that mentions the 84-gene work cites **PMID 26847159** for it, which is a paper about antiphospholipid antibody immunoassay systems and contains no Selank at all. Read the record before you trust the claim.",
      },
      {
        title: "Where the Benefit Claim Breaks: The 2019 BDNF Paradox",
        body:
          "Nearly every page on this compound says Selank upregulates BDNF. That is true in some models and false as a general statement, and the paper that proves it is a 2019 rat study (PMID 31625062) that nobody cites.\n\nKolik et al., *Bulletin of Experimental Biology and Medicine*, 2019, put rats on 10% ethanol as their only fluid for 30 weeks, then gave Selank **0.3 mg/kg/day for 7 days, intraperitoneally**. In the object-recognition test the peptide produced a cognitive-stimulating effect in aged rats not exposed to ethanol (p<0.05) and prevented the development of ethanol-withdrawal memory and attention disturbance (p<0.01). The ex vivo finding is the one that matters here: Selank **prevented an ethanol-induced increase** in BDNF content in the hippocampus and frontal cortex (p<0.05).\n\nSo in that model the untreated ethanol group had high BDNF and Selank brought it back toward baseline. A peptide that normalises a BDNF disturbance is not the same as a peptide that raises BDNF — and the phrase \"upregulates BDNF\" only describes one direction of a state-dependent effect. The 2008 intranasal rat study (PMID 18841804) that is usually quoted alongside this is a three-page report in *Doklady Biological Sciences* on hippocampal expression; it is real, it is indexed, and it is not a human measure either.",
      },
      {
        title: "What the Stress Evidence Does Not Show",
        body:
          "The ceiling is best stated as a list, because the gap between the list and the marketing is the whole story.\n\nThere is **no placebo-controlled trial** of Selank in any indication. There is **no trial in healthy adults** — every human paper found here is in a diagnosed patient population (GAD, neurasthenia, phobic-anxiety, somatoform disorder). All three human datasets are **Russian-language journals** with designs that rarely appear in Western trial registries, and none is tagged as randomised in its PubMed record. The 2008 trial reports no adverse-event data at all, so \"well tolerated\" is an inference from an absence, not a measurement. And the most widely repeated claims — no dependence, no tolerance, no withdrawal — are supported by **no trial abstract this research located**.\n\nThe behavioural work in rats is real and internally consistent: elevated plus maze, chronic-unpredictable-stress models, and a 2017 paper (PMID 28280289) in which Selank **enhanced diazepam's** anxiolytic effect in rats under unpredictable chronic mild stress. None of it is a human outcome. If you want the human trial data pulled apart further, the [Selank vs Semax comparison](/research/semax-vs-selank) and the [Semax cognitive evidence](/research/semax-cognitive-benefits) article cover the adjacent compound.\n\nSelank is sold in the UK as a research reagent for laboratory use only. It is not an approved medicine, and nothing here is a dosing instruction. Current listings are on the [Selank page](/compounds/selank) and the suppliers behind them are in the [vendors directory](/vendors).",
      },
      {
        title: "How to Read a Selank Stress Claim",
        body:
          "Three habits will keep any reader straight. First, ask **which benzodiazepine** a page is comparing Selank to — medazepam in the 2008 GAD study, phenazepam in the 2014 comparison and the 2015 add-on, and the add-on trial is the only one that addressed side-effects. A page that says \"compared to benzodiazepines\" and stops is hiding which of three different designs it means.\n\nSecond, ask **what was measured** — an anxiety rating scale, a serum enkephalin half-life, a gene-expression count, or an open-arm maze. The gene counts are 45 at one hour and 22 at three; if a page gives you no count and no time point, it has not read the paper. Third, ask **how many and who** — 62, 60 and 70 patients, all diagnosed, all in Russian-language journals, and no placebo arm in any of them.\n\nThe verified chemistry is the part that is not in dispute: PubChem CID 11765600, C33H57N11O9, 751.9 g/mol, sequence Thr-Lys-Pro-Arg-Pro-Gly-Pro. The reported CAS is 129954-34-3 — a registry claim repeated across vendors that this research did not independently confirm. That decomposition of what is verified from what is claimed is the same exercise as the certificate work in the [guide to reading a COA](/research/how-to-read-a-coa).",
      },
    ],
    faq: [
      {
        question: "Does Selank reduce stress in humans?",
        answer:
          "The human evidence is two small Russian comparator studies: 62 GAD/neurasthenia patients against medazepam (PMID 18454096) and 60 phobic-anxiety/somatoform patients against phenazepam (PMID 25176261). Neither has a placebo arm. A third study (n=70, PMID 26356395) tested Selank added to phenazepam and reported fewer benzodiazepine side-effects. There is no placebo-controlled trial.",
      },
      {
        question: "How many neurotransmission genes does Selank change?",
        answer:
          "In rat frontal cortex, 45 of 84 genes measured by real-time PCR changed at 1 hour after a 300 µg/kg dose, and 22 at 3 hours (PMID 26924987). That is an animal gene-expression panel, not a human anxiety outcome.",
      },
      {
        question: "Does Selank raise BDNF?",
        answer:
          "Not in one direction. A 2019 rat study found Selank prevented an ethanol-induced increase in BDNF in the hippocampus and frontal cortex (PMID 31625062) — it normalises a disturbance rather than simply raising the level. The intranasal rat study usually quoted (PMID 18841804) is a short report on hippocampal expression.",
      },
      {
        question: "Is Selank a benzodiazepine or does it work like one?",
        answer:
          "No. Binding work reports Selank as a positive allosteric modulator at GABA-A binding sites rather than an agonist, and it can block diazepam and olanzapine modulatory activity (PMID 30255741). The reported comparison in the largest human trial was to medazepam, not to a placebo.",
      },
      {
        question: "Is Selank licensed in the UK?",
        answer:
          "No. It is registered in Russia as an anxiolytic, but is not licensed in the UK and UK listings are research reagents sold for laboratory use only. ViralPeps compares listings and does not sell peptides or issue certificates of analysis.",
      },
    ],
    references: [
      "Zozulia AA, Neznamov GG, Siuniakov TS, et al. [Efficacy and possible mechanisms of action of a new peptide anxiolytic selank in the therapy of generalized anxiety disorders and neurasthenia]. Zh Nevrol Psikhiatr Im S S Korsakova. 2008;108(4):38-48. PMID 18454096. Sixty-two patients (GAD and neurasthenia): 30 selank vs 32 medazepam; Hamilton, Zung, CGI; anxiolytic effects similar, selank showed additional antiasthenic and psychostimulant effects; serum leu-enkephalin half-life increased, mostly in GAD.",
      "Medvedev VE, Tereshchenko ON, Israelian AIu, et al. [A comparison of the anxiolytic effect and tolerability of selank and phenazepam in the treatment of anxiety disorders]. Zh Nevrol Psikhiatr Im S S Korsakova. 2014;114(7):17-22. PMID 25176261. Sixty patients with phobic-anxiety and somatoform disorders; selank vs phenazepam; anxiolytic effect lasted one week after the last dose.",
      "Medvedev VE, Tereshchenko ON, Kost NV, et al. [Optimization of the treatment of anxiety disorders with selank]. Zh Nevrol Psikhiatr Im S S Korsakova. 2015;115(6):33-40. DOI 10.17116/jnevro20151156133-40. PMID 26356395. Seventy patients: 30 phenazepam monotherapy vs 40 selank + phenazepam; HDRS, CGI, Spielberger, UKU, Stroop, verbal fluency, SF-36; reduced phenazepam side-effects during and after withdrawal.",
      "Volkova A, Shadrina M, Kolomin T, et al. Selank Administration Affects the Expression of Some Genes Involved in GABAergic Neurotransmission. Front Pharmacol. 2016 Feb 18;7:31. DOI 10.3389/fphar.2016.00031. PMID 26924987. Rat frontal cortex, 300 µg/kg; 84 genes; 45 changed at 1 h and 22 at 3 h; positive correlation with GABA.",
      "Kolik LG, Nadorova AV, Antipova TA, et al. Selank, Peptide Analogue of Tuftsin, Protects Against Ethanol-Induced Memory Impairment by Regulating of BDNF Content in the Hippocampus and Prefrontal Cortex in Rats. Bull Exp Biol Med. 2019 Sep;167(5):641-644. DOI 10.1007/s10517-019-04588-9. PMID 31625062. 30 weeks 10% ethanol; selank 0.3 mg/kg/day i.p. 7 days; prevented ethanol-induced increase in BDNF in hippocampus and frontal cortex.",
      "Peptide-based Anxiolytics: The Molecular Aspects of Heptapeptide Selank Biological Activity. Protein Pept Lett. 2018. DOI 10.2174/0929866525666180925144642. PMID 30255741. Radioligand analysis: positive allosteric modulation of [3H]GABA binding; blocks diazepam and olanzapine modulatory activity non-cumulatively.",
      "Kasian A, Kolomin T, Andreeva L, et al. Peptide Selank Enhances the Effect of Diazepam in Reducing Anxiety in Unpredictable Chronic Mild Stress Conditions in Rats. Behav Neurol. 2017;2017:5091027. PMID 28280289.",
      "Inozemtseva LS, Karpenko EA, Dolotov OV, et al. Intranasal administration of the peptide Selank regulates BDNF expression in the rat hippocampus in vivo. Dokl Biol Sci. 2008 Jul-Aug;421:241-3. DOI 10.1134/s0012496608040066. PMID 18841804.",
      "Kost NV, Sokolov OIu, Gabaeva MV, et al. [Semax and selank inhibit the enkephalin-degrading enzymes from human serum]. Bioorg Khim. 2001 May-Jun;27(3):180-3. PMID 11443939.",
      "Zozulya AA, Kost NV, Sokolov OY, et al. The inhibitory effect of Selank on enkephalin-degrading enzymes as a possible mechanism of its anxiolytic activity. Bull Exp Biol Med. 2001 Apr;131(4):315-7. PMID 11550013.",
      "PubChem compound record CID 11765600 (Selank), retrieved via PUG REST 17 December 2026: MolecularFormula C33H57N11O9; MolecularWeight 751.9; sequence Thr-Lys-Pro-Arg-Pro-Gly-Pro; IUPAC resolves to the 7-residue chain.",
      "PMID 26847159 (cited by a competitor as a selank transcriptomic study) resolves on PubMed to a 2016 paper on antiphospholipid antibody immunoassay systems, Int J Lab Hematol 38(2):172-82 — no selank content.",
    ],
  },
};
