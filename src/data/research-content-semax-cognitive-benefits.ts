import type { ResearchPageContent } from "./research-content-hmg-price";

// appended by Class D queue DAY 6 (semax, Lane A) — see class-d-article-queue.md
export const semaxCognitiveBenefitsContent: Record<string, ResearchPageContent> = {
  "semax-cognitive-benefits": {
    slug: "semax-cognitive-benefits",
    compoundSlug: "semax",
    pullQuote:
      "Semax cognitive benefits rest on one number: a 1.4-fold rise in BDNF protein in the rat hippocampus after a single 50 µg/kg dose. Every human study that measured cognition did it in patients, not healthy adults, and the only trial that tested it in a disease population found the clinical scores did not move.",
    quickInfo: [
      { label: "Class", value: "Synthetic heptapeptide — ACTH(4-7) analogue, Met-Glu-His-Phe-Pro-Gly-Pro" },
      { label: "Identity", value: "C37H51N9O10S · 813.9 g/mol · PubChem CID 122178 (same peptide also registered as CID 9811102)" },
      { label: "Rodent potency", value: "Single 50 µg/kg dose: BDNF protein 1.4-fold, trkB phosphorylation 1.6-fold (PMID 16996037)" },
      { label: "Healthy-volunteer cognition trial", value: "None found — no trial with a cognitive score as primary endpoint" },
      { label: "Imaging evidence", value: "Resting-state fMRI: n=24 (PMID 30225715), n=52 (PMID 32342318) — network signal, not a task result" },
      { label: "Largest human trial cited", value: "110 post-stroke patients, open-label rehabilitation subgroups, 6000 µg/day (PMID 29798983)" },
      { label: "The negative", value: "27 motor neuron disease patients: no effect on denervation or clinical scores (PMID 18379501)" },
      { label: "UK status", value: "Not licensed; a research reagent, not a medicine" },
    ],
    sections: [
      {
        title: "What \"Semax Cognitive Benefits\" Actually Comes From",
        body:
          "Search for Semax cognitive benefits and you will be told it raises BDNF. What is rarely attached to that sentence is a size. There is one: a single subcutaneous dose of 50 µg/kg body weight produced a **1.4-fold increase in BDNF protein** and **1.6-fold increase in trkB tyrosine phosphorylation** in the rat hippocampus, with a 3-fold rise in BDNF exon III mRNA and a 2-fold rise in trkB mRNA (Dolotov et al., *Brain Research*, 2006, PMID 16996037). The animals also made more conditioned avoidance responses.\\n\\nThat is a rat. It is not a cognitive outcome, it is a protein level and a fear-motivated behaviour, and it was measured in one dose in one species by one laboratory. But it is the source of almost everything sold as \"Semax improves memory\", and nearly every page that repeats the claim leaves the number off. The whole [Semax compound page](/compounds/semax) carries the pharmacology; this article is about what the cognition claim is built on.\\n\\nSo this page takes the evidence in the order it actually exists: the rat mechanism, the two healthy-volunteer imaging studies, the patient trials — including the one that found nothing — and then the evidence ceiling. The distinction matters because Semax is a research reagent sold in the UK for laboratory use only, not a licensed medicine, and the difference between a mechanism and a benefit is the whole question for a reader.",
      },
      {
        title: "The Mechanism: BDNF, trkB and a Moscow Lab",
        body:
          "Semax is a heptapeptide: Met-Glu-His-Phe-Pro-Gly-Pro. It is a four-residue fragment of ACTH (residues 4-7) with a Pro-Gly-Pro tail attached at the C-terminus (PMID 16996037; PubChem CID 122178). The tail is what makes it a drug rather than a hormone fragment — it is the same Pro-Gly-Pro motif used in [Selank](/research/selank-user-reports) — and it is designed to let the molecule be given intranasally and survive long enough to reach the brain.\\n\\nThe mechanistic case built on that structure is a neurotrophin case. BDNF (brain-derived neurotrophic factor) is a growth factor that supports the survival of neurons and synaptic plasticity; its receptor, trkB, is the switch. Much of the Semax literature reports that the peptide nudges both the ligand and the receptor upward, and the pathway is the same one that every \"brain health\" claim in this category leans on.\\n\\nTwo things about that literature should temper a reader. First, the series of papers that establishes the mechanism — the 2006 rat study, the 2007 neurotrophin gene-expression paper (PMID 17353092), the 2014 genome-wide ischaemia study (PMID 24661604) and the 2020 ischaemia-reperfusion transcriptome paper (PMID 32580520) — comes overwhelmingly from one group at the Institute of Molecular Genetics, Russian Academy of Sciences, in Moscow. That is a productive, serious research line. It is not independent replication. Second, the mechanism is reported in **animals with brain injury or ischaemia** in most of these papers — not in healthy animals and not in healthy people. Whether a 1.4-fold change in a dish or a rat hippocampus translates into a measurable change in attention or memory in an adult who is not injured is the question none of these studies was designed to answer.",
      },
      {
        title: "What the Healthy-Volunteer Studies Measured — and Did Not",
        body:
          "There are two published human studies in healthy volunteers that are commonly pulled into the cognitive argument. Neither measured cognition.\\n\\nThe first is a resting-state functional MRI study (Lebedeva et al., *Bulletin of Experimental Biology and Medicine*, 2018, PMID 30225715). Twenty-four healthy volunteers — 11 men and 13 women, mean age 43.9 ± 9.5 years — received either 1% intranasal Semax (14 participants) or placebo (10), and were scanned before dosing and again 5 and 20 minutes afterwards. The finding was a **greater volume of the rostral subcomponent of the default mode network**, in the medial frontal cortex, in the Semax group versus controls. That is a real imaging difference and worth quoting carefully: it is a difference in a resting brain-network measurement in 24 people. There was no memory test, no attention test, no cognitive task — just the scan.\\n\\nThe second is a whole-brain functional-connectivity analysis (Panikratova et al., *Doklady Biological Sciences*, 2020, PMID 32342318) of 52 healthy participants that looked at Semax and the related anxiolytic Selank. Again the output is connectivity between regions of interest, not a score on a test of thinking.\\n\\nSo the honest statement is this: in healthy adults, Semax has been shown to shift functional brain-network measures in two small Russian studies with no clinical endpoint and no cognitive task. That is an interesting physiological signal. It is not a demonstrated cognitive benefit, and a page that presents these studies as proof that Semax sharpens focus has read them for a result that is not in them.",
      },
      {
        title: "The Patient Trials: Stroke, Optic Nerve, and One That Failed",
        body:
          "The human evidence that does involve a clinical outcome comes from patients, and it is worth reading the largest and the most negative together.\\n\\nThe largest is a prospective study of **110 patients after ischaemic stroke** (Gusev et al., *Zhurnal Nevrologii i Psikhiatrii*, 2018, PMID 29798983). Patients were divided into early and late rehabilitation groups, and each group was split again into those who received Semax and those who did not — two 10-day courses of 6000 µg/day with a 20-day interval. The Semax subgroups showed a rise in plasma BDNF that stayed elevated through the study, and an accelerated improvement on the Barthel index of functional independence and on motor scores. That is a genuine result in a real population. The design, though, is not a blinded, placebo-controlled trial: it is described as subgrouped within rehabilitation-timing windows, in Russian, with the outcomes correlational (higher BDNF tracked with better Barthel scores).\\n\\nThe most negative result is smaller and almost never quoted. In 27 patients with motor neuron disease, an open-label trial of 1% intranasal Semax (12 mg/day in two 10-day courses) **found no effect on the course of muscle denervation or on the clinical rating scales** (Serdiuk et al., *Zhurnal Nevrologii i Psikhiatrii*, 2007, PMID 18379501). What improved was the composite quality-of-life score, attributed by the authors to emotional state and motivation rather than to neurological change. The trial's own conclusion was that Semax did not influence the disease process.\\n\\nThere is earlier Russian-language work on optic nerve disease (PMID 11569188; PMID 10741256) reporting advantages over standard neuroprotective therapy in glaucoma patients, and a small chronic brain-ischaemia study, but the pattern is the same: patient populations, comparative rather than placebo-controlled designs, and outcomes that are functional or electrophysiological.\\n\\n| Study | Population | Dose / design | Cognitive-type endpoint | Result |\\n|---|---|---|---|---|\\n| PMID 30225715 | 24 healthy volunteers | 1% intranasal vs placebo, single session | Resting-state fMRI only | Greater rostral DMN volume; no cognitive task |\\n| PMID 32342318 | 52 healthy volunteers | Intranasal, connectivity study | Whole-brain functional connectivity | Network differences; no cognitive task |\\n| PMID 29798983 | 110 post-stroke patients | 6000 µg/day, 2×10 days; rehabilitation subgroups | Barthel index, motor scale, plasma BDNF | Faster improvement in Semax subgroup; not blinded |\\n| PMID 18379501 | 27 motor neuron disease patients | 12 mg/day, open-label | Denervation, clinical rating scales, quality of life | No effect on denervation or clinical scores; QoL improved |\\n\\nWhat this shows is that the cognitive promise has been extrapolated from stroke recovery and brain-network imaging. Neither is a healthy-adult cognitive trial.",
        table: {
          header: ["Study", "Population", "Design / dose", "Endpoint", "Result"],
          rows: [
            ["PMID 30225715", "24 healthy volunteers", "1% intranasal vs placebo, single session", "Resting-state fMRI", "Greater rostral DMN volume; no cognitive task"],
            ["PMID 32342318", "52 healthy volunteers", "Intranasal, connectivity analysis", "Whole-brain functional connectivity", "Network differences; no cognitive task"],
            ["PMID 29798983", "110 post-stroke patients", "6000 µg/day, 2×10-day courses; rehabilitation subgroups", "Barthel index, motor scale, plasma BDNF", "Faster functional improvement in Semax subgroup; not blinded"],
            ["PMID 18379501", "27 motor neuron disease patients", "12 mg/day, open-label, 2×10-day courses", "Denervation, clinical ratings, QoL", "No effect on denervation or clinical scores; QoL improved"],
          ],
        },
      },
      {
        title: "Why the Healthy-Adult Claim Has Not Been Tested",
        body:
          "The question a reader searching for cognitive benefits is asking — does this improve attention, memory or processing speed in a person without a brain injury — is precisely the question the literature has not answered.\\n\\nIt is not an accident. Healthy-volunteer cognitive trials are expensive, need a validated test battery, need enough participants to detect a small effect, and need a sponsor with a reason to run them. Semax's clinical development happened in Russia, where it was registered for stroke, transient ischaemic attacks, cognitive disorders of various origins and optic nerve disease. Its evidence base therefore grew around those indications. The results on the licensed indications are hard to read directly because most of the studies are in Russian-language journals with designs that rarely appear in Western trial registries; the two Russian patient studies above are about as much as a non-Russian reader can verify from the abstract alone.\\n\\nWhat fills the gap is the supplement market. Pages selling Semax for focus quote the rodent BDNF figures and the imaging studies together as if they were one continuous chain of proof. They are not: animal mechanism, human network signal, and patient rehabilitation are three different claims, and only the third is a clinical outcome — in people with a stroke. There is no trial in which a healthy adult's sustained attention or working memory was the endpoint, and no page can honestly claim there is.\\n\\nIf you want a fuller treatment of where Semax use has been reported by users outside trials, the [Semax user reports](/research/semax-user-reports) piece covers the forum discussion, and the [comparison with Selank](/research/semax-vs-selank) covers the related compound.",
      },
      {
        title: "What the Evidence Ceiling Looks Like for a Reader",
        body:
          "Semax is sold in the UK as a research reagent for laboratory use only. It is not an approved medicine, and nothing here is a dosing instruction or a suggestion that the results below transfer to unsupervised use.\\n\\nThe ceiling is straightforward once the claims are separated from the evidence. For **mechanism**, the evidence is solid and in rats: a single 50 µg/kg dose increases BDNF protein 1.4-fold and trkB signalling in the hippocampus (PMID 16996037), with a body of follow-up work from the same Moscow group on neurotrophin and immune-gene expression after ischaemia. For **brain-network effect in healthy people**, there are two small imaging studies showing differences in resting-state fMRI. For **clinical outcome**, there is a 110-patient post-stroke rehabilitation study favouring Semax on functional independence, in an unblinded subgroup design. For **cognition in healthy adults**, there is no trial.\\n\\nThat limits what any page can say. A reader thinking about research is looking at a compound with a plausible neurotrophic mechanism, a real but small human imaging signal, and a clinical programme concentrated in a single country's patient populations. That is a legitimate research interest. It is not evidence of a cognitive enhancement effect in healthy people, and the recommendation to treat the gap as unknown rather than as a benefit is the only defensible one.",
      },
      {
        title: "How to Read a Semax Claim in the Wild",
        body:
          "Three habits will keep you straight on any page about Semax. Ask what was actually measured — a protein level, a scan, a functional scale, or a test score. Ask who was measured — a rat, a healthy volunteer, or a patient three months after a stroke. And ask how many — the imaging studies enrolled 24 and 52 people; the largest patient study 110; the negative one 27.\\n\\nIf a page claims a cognitive benefit and gives you none of those three, it is inferring one. If it reports a memory percentage with no citation you can look up, be more sceptical still — the widely circulated \"71% versus 41%\" memory figure appears on several vendor pages without a traceable primary study, and a PubMed search for Semax memory volunteers does not surface it. The same discipline applies to reading any peptide claim, including the certificate work covered in the [guide to reading a COA](/research/how-to-read-a-coa): what document, what lot, what measurement.\\n\\nThe verified chemistry is the part nobody argues about: PubChem CID 122178, formula C37H51N9O10S, 813.9 g/mol, the seven-residue sequence Met-Glu-His-Phe-Pro-Gly-Pro. The same peptide is also registered as CID 9811102, which is not a second compound. Current UK listings for the compound are on the [Semax page](/compounds/semax), and the suppliers behind them in the [vendors directory](/vendors).",
      },
    ],
    faq: [
      {
        question: "Does Semax actually improve cognition in healthy people?",
        answer:
          "Not established. No trial has measured a cognitive test score as a primary endpoint in healthy adults. The healthy-volunteer studies (PMID 30225715, n=24; PMID 32342318, n=52) measured resting-state brain-network activity, not cognitive performance. The trials with clinical outcomes were done in patients after stroke or with optic nerve disease.",
      },
      {
        question: "How much does Semax raise BDNF?",
        answer:
          "In rats, a single 50 µg/kg dose produced a 1.4-fold increase in BDNF protein and a 1.6-fold increase in trkB tyrosine phosphorylation in the hippocampus (PMID 16996037). That is an animal measure after one dose, not a human cognitive result.",
      },
      {
        question: "Has Semax ever failed a trial?",
        answer:
          "Yes. An open-label study in 27 patients with motor neuron disease found no effect on muscle denervation or on clinical rating scales; only a quality-of-life score improved (PMID 18379501). It is rarely quoted on vendor pages.",
      },
      {
        question: "What does the 'default mode network' study show?",
        answer:
          "Lebedeva et al. (PMID 30225715) scanned 24 healthy volunteers before and after intranasal 1% Semax or placebo and found a greater volume of the rostral default-mode-network subcomponent in the Semax group. There was no memory or attention test, so it is a network signal, not a cognitive benefit.",
      },
      {
        question: "Is Semax a medicine in the UK?",
        answer:
          "No. It is registered in Russia for several neurological indications but is not licensed in the UK. UK listings are research reagents sold for laboratory use only. ViralPeps compares listings and does not sell peptides or issue certificates of analysis.",
      },
    ],
    references: [
      "Dolotov OV, Karpenko EA, Inozemtseva LS, et al. Semax, an analog of ACTH(4-10) with cognitive effects, regulates BDNF and trkB expression in the rat hippocampus. Brain Res. 2006 Oct 30;1117(1):54-60. DOI 10.1016/j.brainres.2006.07.108. PMID 16996037. Single 50 µg/kg application: 1.4-fold BDNF protein, 1.6-fold trkB phosphorylation, 3-fold BDNF exon III mRNA, 2-fold trkB mRNA; increased conditioned avoidance reactions.",
      "Lebedeva IS, Panikratova YR, Sokolov OY, et al. Effects of Semax on the Default Mode Network of the Brain. Bull Exp Biol Med. 2018 Sep;165(5):653-656. DOI 10.1007/s10517-018-4234-3. PMID 30225715. 24 healthy volunteers (11 men, 13 women, 43.9±9.5 y); 14 Semax 1% intranasal vs 10 placebo; resting-state fMRI before, 5 and 20 min after; greater rostral (medial frontal) DMN subcomponent volume in the Semax group.",
      "Panikratova YR, Lebedeva IS, Sokolov OY, et al. Functional Connectomic Approach to Studying Selank and Semax Effects. Dokl Biol Sci. 2020 Jan;490(1):9-11. DOI 10.1134/S001249662001007X. PMID 32342318. 52 healthy participants, whole-brain resting-state functional connectivity.",
      "Gusev EI, Martynov MY, Kostenko EV, Petrova LV, Bobyreva SN. [The efficacy of semax in the treatment of patients at different stages of ischemic stroke]. Zh Nevrol Psikhiatr Im S S Korsakova. 2018;118(3. Vyp. 2):61-68. DOI 10.17116/jnevro20181183261-68. PMID 29798983. 110 post-ischaemic-stroke patients; semax 6000 µg/day, two 10-day courses 20 days apart; plasma BDNF increased; Barthel index and motor performance improved faster in semax subgroups.",
      "Serdiuk AV, Levitskii GN, Miasoedov NF, Skvortsova VI. [The study of chronic partial denervation and quality of life in patients with motor neuron disease treated with semax]. Zh Nevrol Psikhiatr Im S S Korsakova. 2007;107(4):29-39. PMID 18379501. 27 MND patients, open-label sequential groups, 1% Semax 12 mg/day; no effect on the course of denervation or clinical estimates; quality-of-life score improved.",
      "Kurysheva NI, Shpak AA, Ioileva EE, et al. [Semax in the treatment of glaucomatous optic neuropathy in patients with normalized ophthalmic tone]. Vestn Oftalmol. 2001 Jul-Aug;117(4):5-8. PMID 11569188.",
      "Dolotov OV, et al. Neurotrophin gene expression in rat brain under the action of Semax, an analogue of ACTH 4-10. Neurosci Lett. 2007;417(2):201-5. PMID 17353092.",
      "The peptide semax affects the expression of genes related to the immune and vascular systems in rat brain focal ischemia: genome-wide transcriptional analysis. BMC Genomics. 2014;15:228. PMID 24661604.",
      "Novel Insights into the Protective Properties of ACTH((4-7))PGP (Semax) Peptide at the Transcriptome Level Following Cerebral Ischaemia-Reperfusion in Rats. Genes (Basel). 2020 Jun 22. PMID 32580520.",
      "PubChem compound record CID 122178 (Semax), retrieved via PUG REST 16 December 2026: MolecularFormula C37H51N9O10S; MolecularWeight 813.9; InChIKey AFEHBIGDWIGTEH-CXFOGXNKSA-N. Second registration CID 9811102 ('ACTH (4-7), Pro-Gly-Pro-'), same formula and MW, InChIKey AFEHBIGDWIGTEH-AQRCPPRCSA-N.",
    ],
  },
};
