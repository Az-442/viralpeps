import type { ResearchPageContent } from "./research-content-hmg-price";

// appended by Class C queue day 19 (Adamax) — see class-c-article-queue.md
export const adamaxContent: Record<string, ResearchPageContent> = {
  "adamax-research-guide": {
    slug: "adamax-research-guide",
    compoundSlug: "adamax",
    pullQuote:
      "Adamax is a name for a design intent rather than a registered molecule — Semax with an adamantane cage bolted on. The mass is checkable arithmetic, the 7-residue backbone is verifiable in PubChem, and the zero-study evidence file is verifiable in seconds. What is not verifiable is the thing most pages sell: that the cage makes it stronger.",
    quickInfo: [
      { label: "Compound", value: "Adamax — trade-style name, not an INN" },
      { label: "Described as", value: "Ac-Met-Glu-His-Phe-Pro-Gly-Pro-adamantylglycine-NH₂" },
      { label: "Backbone", value: "7 residues (Semax / ACTH(4-10) analogue) — not 9" },
      { label: "Molecular formula", value: "C50H69N11O11S (computed from the stated mass)" },
      { label: "Molecular weight", value: "1032.21 g/mol average; monoisotopic ≈1031.49" },
      { label: "CAS", value: "None — no record exists. Omitted deliberately." },
      { label: "PubChem", value: "No entry for 'Adamax'" },
      { label: "Peer-reviewed studies", value: "Zero under this name" },
      { label: "The 984 Da trap", value: "Same backbone, no adamantane cage — a different compound" },
      { label: "Status", value: "Research use only; no regulatory approval anywhere" },
    ],
    sections: [
      {
        title: "\"Adamax\" Is a Name, Not a Molecule",
        body:
          "Most research peptides have an anchor. BPC-157 has a sequence and a CAS number. Semax has a PubChem record, a Russian clinical literature, and decades of use. Adamax has none of those. It has a name that vendors use to describe a design intent: take Semax, attach an adamantane cage, and hope the result is more stable, longer-acting and more brain-penetrant than the parent.\n\nThat intent is chemically coherent. Adamantane is the rigid tricyclic hydrocarbon that sits at the centre of **amantadine and memantine**, two small molecules with real clinical histories, and caging peptides to raise lipophilicity is an established medicinal-chemistry tactic. But there is a difference between a coherent design intent and a characterised compound, and Adamax sits entirely on the wrong side of it. A search of PubChem for the name returns a 404. A search of PubMed for the name returns no indexed papers. There is no International Nonproprietary Name, no registry entry, and — as several unusually careful vendor pages now state outright — no published primary characterisation of the attachment point or the linker chemistry.\n\nThat makes Adamax unusual among the compounds on this site. For most, the honest article is \"the identity is solid, the human evidence is thin.\" Here the identity is a market convention and the evidence file is empty. Both facts need stating plainly, because they change how you read a supplier's page and, above all, how you read a certificate of analysis. The [compound page](/compounds/adamax) lists what UK suppliers currently advertise; what follows is what can actually be verified about the material itself.",
      },
      {
        title: "The Backbone — Why It Is Seven Residues, Not Nine",
        body:
          "Adamax is routinely described as a \"nine-amino-acid\" peptide. That count comes from a real but different molecule, and untangling it is the first practical step in reading a supplier page correctly.\n\nSemax is a heptapeptide with the sequence **Met-Glu-His-Phe-Pro-Gly-Pro**. It is an analogue of the ACTH(4-10) fragment, and PubChem records it as CID 9811102, formula C37H51N9O10S, mass 813.9. The best-established commercial Semax variant adds an N-terminal acetyl group, giving **N-acetyl Semax** — CID 172638603, C39H54N10O10S, mass 855.0. Neither is a nine-residue molecule.\n\nThe \"984 Da\" form often labelled Adamax is **Ac-Met-Glu-His-Phe-Pro-Gly-Pro-Ala-Gly-OH** — the acetylated Semax backbone extended with an Ala-Gly dipeptide. That is the nine-residue count, and it is stated as precisely that by the third-party laboratory Janoshik in its own analysis catalogue, which lists \"ADAMAX (984 Da) — Adamax lacking adamantane moiety\" as one target and \"ADAMAX (1032 Da)\" as another.\n\nThe form the market is actually selling at 1032 Da is the same acetylated backbone terminating in a single **adamantylglycine** residue as the amide. The backbone is still the seven-residue Semax sequence; the cage is an end-group, not two extra amino acids. Anyone quoting \"nine amino acids\" for the 1032 Da product has carried the residue count across from the 984 Da variant without checking which molecule they were describing.",
      },
      {
        title: "Adamax Molecular Identity — and the Formula That Does Not Compute",
        body:
          "The most quoted mass for Adamax is **1032.22 g/mol**, with a monoisotopic mass near 1031.49 Da. Both figures are consistent across independent sources, and a stated mass of ~1032 is also what appears on supplier certificates. That much can be taken as settled.\n\nWhat cannot be taken as settled is the formula that gets printed next to it. The correct empirical formula for the 1032 Da adamantyl species is **C50H69N11O11S**. Computed from standard average atomic weights, that gives 1032.21 — a match to four significant figures. An alternative formula circulating in the market, **C54H69N11O11S**, computes to **1080.26**, and one supplier page carries both the C54 formula and a stated mass of 1032.22 in the same table. Those two figures cannot both be right; the formula is out by 48 Da. This is not obscure — it is arithmetic anyone can redo — and no page reviewed for this article had done it.\n\n**There is no CAS number for Adamax, and this article will not supply one.** A name with no registry entry has no CAS Registry Number, and any vendor printing a ten-digit CAS figure for this compound is either quoting a number that belongs to something else or has invented it. Several of the more careful pages now say \"not available\" in that field, which is the correct answer. The absence is information: it tells you the material is a market-defined analogue, not a catalogued reference standard.\n\nThe practical implication for certificates is covered in the companion price guide, but the headline is simple. A COA for Adamax that reports **984** has sold you unmodified acetylated Semax-Ala-Gly with no adamantane cage. A COA that reports **1032** matches the intended product. Those two numbers differ by roughly 48 Da, and a mass-spec trace resolves which one is in the vial.",
      },
      {
        title: "The Proposed Mechanism — Inherited, Not Demonstrated",
        body:
          "No mechanism has been demonstrated for Adamax. Every mechanism statement on the market — including the ones that read as settled fact — is inherited from the Semax literature and then assumed to survive the modification. It is worth being explicit about what that inheritance does and does not license.\n\n**The parent mechanism.** Semax raises brain-derived neurotrophic factor in the rat basal forebrain (Dolotov et al., *J Neurochem*, 2006 — PMID 16635254), and regulates BDNF and its receptor trkB in the rat hippocampus (*Brain Research*, 2006 — PMID 16996037). It activates dopaminergic and serotoninergic systems in rodents (PMID 16362768). It has no corticotropic activity despite its ACTH ancestry, which is why it is studied as a neuropeptide rather than as an endocrine agent. These are real findings, in animals, about Semax.\n\n**What the modification is supposed to do.** An adamantane cage is bulky, rigid and strongly lipophilic. Attached to the C-terminus of a polar peptide the intended effects are three: reduced access for exopeptidases, changed partitioning into lipid phases, and — the claim that carries the advertising — improved passage across the blood-brain barrier. The N-terminal acetyl group does similar work from the other end, and there is a specific paper on why: acetylating the N-terminus of Semax measurably changed its **copper(II) and zinc(II) coordination** and its biological properties (*Journal of Inorganic Biochemistry*, 2016 — PMID 27586814).\n\n**What nobody has measured.** There is no partition coefficient, no plasma-stability assay, no receptor binding comparison against Semax, and no brain-exposure measurement for the adamantyl conjugate. The literature gap is not \"we need more trials\" — it is that the basic physicochemical characterisation that would justify calling this a better molecule has not been published.\n\n**The receptor-breadth finding that does not fit.** Semax was shown in 2025 to target the μ-opioid receptor gene **Oprm1**, promoting deubiquitination and functional recovery after spinal cord injury in female mice (*British Journal of Pharmacology* — PMID 40692165). That is a receptor engagement the BDNF narrative does not accommodate, and it appears on no page that markets Adamax as a BDNF-upregulating nootropic.",
      },
      {
        title: "What the Semax Literature Actually Supports",
        body:
          "Because every Adamax claim rests on Semax, the honest thing to do is state what that literature does and does not show — without lending it to a molecule it was not measured on.\n\n**Real, and animal-based.** BDNF upregulation in specific rat brain regions (PMIDs 16635254, 16996037). Monoaminergic activation in rodents (16362768). Compensation of ischaemia-disrupted gene expression in rat brain a day after experimental stroke (*Biomedicines*, 2024 — PMID 39767736). Antidepressant-like and antistress behaviour in male rats under chronic unpredictable stress (*European Journal of Pharmacology*, 2024 — PMID 39442746). Modulation of immune-response genes during ischaemic injury in rats (PMID 28255762) — and it is worth noting that this paper's own title refers to an **ACTH(4-7)** analogue, not ACTH(4-10), a detail no competitor page has picked up.\n\n**Real, and human — but Russian-language and old.** Two stroke studies in *Zhurnal Nevrologii i Psikhiatrii*: one from 1997 (PMID 11517472) on the acute period of hemispheric ischaemic stroke, one from 2018 (PMID 29798983) on patients at different stroke stages. These are clinical studies of Semax, in a Russian hospital setting, published in a domestic journal. They are genuine and they are also the kind of evidence that does not transfer across regulatory jurisdictions easily. They say nothing at all about Adamax.\n\n**Not supported for Adamax at any strength.** That the cage improves brain penetration. That the compound is two to three times more potent than Semax — a figure repeated by vendors with no source, and one of the cleanest examples of a quantitative claim lacking a quantitative source. That it has a half-life of \"8–10 hours,\" which one price-comparison site states; Semax's own reported elimination profile is on the order of tens of minutes, and no pharmacokinetic study of any adamantyl conjugate exists to support an order-of-magnitude extension. That it produces cognitive, mood or neuroprotective effects in humans.\n\n**One more inheritance worth naming.** Because Semax derives from ACTH(4-10), some pages file Adamax under melanocortin compounds and describe MC4 receptor activation. Semax is specifically noted for having *no* corticotropic activity, and no binding data exist for the conjugate. The melanocortin label describes the ancestry of a seven-residue fragment, not the pharmacology of a caged version of it.",
      },
      {
        title: "The Evidence Ceiling, Stated Plainly",
        body:
          "There is no way to soften this and no reason to try. **There are zero peer-reviewed studies of Adamax.** Not thin — zero. No registered human trial, no published pharmacokinetic study, no in vitro receptor profile, no formal toxicology. Searches of PubMed for the name return nothing, and the pages that are honest about this say so in their first paragraph.\n\nThe consequences compound. Without an established identity the analytical standard for the material does not exist, which means every certificate is a certificate against a *supplier's own* specification rather than against a reference. Without a pharmacology study the dose ranges quoted on vendor sites — typically in the low-milligram intranasal range, with onset and peak figures attached — are conventions carried over from Semax, not measurements of this compound. And without a toxicology dataset there is no basis for a safety statement of any kind, including the reassuring ones.\n\nThat last point is worth separating out because it is where vendor pages are least careful. \"Mild nasal irritation, occasional headache, no major adverse effects reported\" is a sentence that gets written about any intranasal peptide. For Adamax specifically, an absence of reported adverse events reflects an absence of structured reporting, not a demonstrated safety margin. The same is true of the claim that the adamantane moiety is safe because amantadine and memantine are. Sharing a cage-shaped hydrocarbon across a small molecule and a peptide conjugate does not transfer safety, in either direction.\n\nNone of this makes Adamax uninteresting. A lipophilic conjugate of a peptide with a genuine rodent BDNF literature is a reasonable thing to want to characterise, and the honest framing of the compound — an analogy whose chemistry is coherent and whose biology is unknown — is more useful to a researcher than either the marketing or the dismissal. What it does mean is that everything you read about the compound is a hypothesis, and should be treated as one. The [compound page](/compounds/adamax) shows what the UK market currently lists, and the companion [Adamax UK price guide](/research/adamax-uk-price-guide) covers what the spread between those listings means and how to read a certificate for a compound whose two likely masses differ by 48 Da.",
      },
      {
        title: "How to Read Adamax Research Honestly",
        body:
          "A short protocol, in the order that resolves the most uncertainty fastest.\n\n**First, decide which molecule the source is describing.** 984 Da or 1032 Da. Nine-residue or seven-residue. Adamantyl or plain. Almost every factual disagreement between Adamax pages, including the formula that does not compute and the half-life that does not fit, traces back to someone mixing the two.\n\n**Second, check the arithmetic.** Take the stated mass and see whether the stated formula produces it. C50H69N11O11S gives 1032.21. If the page prints a different formula, the page did not check. This takes under a minute and eliminates most of the field.\n\n**Third, ignore every potency multiplier.** \"Two to three times stronger than Semax\" is a number with no study behind it, attached to a compound for which no binding assay has been run. It is not a modest overstatement; it is the entire mechanism of the marketing.\n\n**Fourth, treat the Semax literature as background, clearly labelled.** It is legitimate to reason from the parent compound about what a lipophilic analogue might do. It is not legitimate to present the parent's rodent findings as findings about the analogue. The distinction is the whole editorial difference between a page that helps and a page that sells.\n\n**Fifth, treat the certificate as the only primary evidence you have.** For a compound with no reference standard, the lot-specific mass-spectrometry trace is the only document that says what is in the vial. Purity by HPLC alone tells you how clean it is, never what it is. The general method is in the [COA reading guide](/research/how-to-read-a-coa), the reconstitution and handling background is in the [reconstitution guide](/research/peptide-reconstitution-guide), and readers comparing Adamax against its parent will find the [Semax research guide](/research/semax-deep-dive) useful for the parts of the pharmacology that are actually established.",
      },
    ],
    faq: [
      {
        question: "Is Adamax a real peptide or just a marketing name?",
        answer:
          "Both, in a specific sense. The molecule it describes — an acetylated Semax backbone with an adamantylglycine terminus, average mass ~1032 Da — is a definite chemical structure and the arithmetic checks out. But \"Adamax\" is a trade-style name, not an International Nonproprietary Name, and there is no PubChem record, no CAS Registry Number and no published primary characterisation of its attachment chemistry. It names a design intent rather than a catalogued reference standard.",
      },
      {
        question: "How many amino acids does Adamax have?",
        answer:
          "The 1032 Da form has a seven-residue backbone — Met-Glu-His-Phe-Pro-Gly-Pro, the Semax sequence — capped with an N-terminal acetyl and a C-terminal adamantylglycine amide. The \"nine amino acids\" figure comes from the 984 Da variant, which is Ac-Met-Glu-His-Phe-Pro-Gly-Pro-Ala-Gly-OH: the same backbone extended with an Ala-Gly dipeptide and no adamantane cage.",
      },
      {
        question: "What is Adamax's molecular formula?",
        answer:
          "C50H69N11O11S for the 1032 Da adamantyl form. Computed from standard average atomic weights that gives 1032.21 g/mol, which matches the widely quoted stated mass of 1032.22. A formula of C54H69N11O11S appears on at least one vendor page and computes to 1080.26 — it cannot be right for a 1032 Da compound.",
      },
      {
        question: "Does Adamax have a CAS number?",
        answer:
          "No. There is no CAS Registry Number for Adamax because there is no registry entry for the compound. Any vendor listing a ten-digit CAS number for it is either quoting a number belonging to a different substance or has fabricated one. ViralPeps omits the field rather than print an unverified figure.",
      },
      {
        question: "Are there any published studies on Adamax itself?",
        answer:
          "Zero. No peer-reviewed paper is indexed under the name, and there are no registered human trials, no pharmacokinetic studies and no receptor-binding data for the adamantyl conjugate. All mechanism claims on the market are extrapolated from the Semax literature in rodents and are labelled as such on the more careful pages.",
      },
      {
        question: "Does ViralPeps sell Adamax?",
        answer:
          "No. ViralPeps is a comparison and research-information site. It does not sell peptides, does not issue certificates of analysis, and does not verify supplier documentation. The compound page lists what UK suppliers advertise so prices and specifications can be compared; the material itself is sold by those suppliers for laboratory research use only.",
      },
    ],
    references: [
      "PubChem PUG-REST name queries, 30 November 2026: 'Adamax' returns PUGREST.NotFound (no record). Semax = CID 9811102, C37H51N9O10S, 813.9. N-acetyl Semax = CID 172638603, C39H54N10O10S, 855.0. ACTH(4-10) = CID 123787. Adamantane = CID 9238, C10H16, 136.23.",
      "Empirical formula C50H69N11O11S computed to 1032.21 g/mol from standard average atomic weights (C 12.0107, H 1.00794, N 14.0067, O 15.9994, S 32.065). C54H69N11O11S computes to 1080.26.",
      "Dolotov OV, et al. Semax, an analogue of adrenocorticotropin (4-10), binds specifically and increases levels of brain-derived neurotrophic factor protein in rat basal forebrain. J Neurochem. 2006 Apr. PMID 16635254.",
      "Dolotov OV, et al. Semax, an analog of ACTH(4-10) with cognitive effects, regulates BDNF and trkB expression in the rat hippocampus. Brain Res. 2006 Oct 30. PMID 16996037.",
      "Eremin KO, et al. Semax, an ACTH(4-10) analogue with nootropic properties, activates dopaminergic and serotoninergic brain systems in rodents. Neurochem Res. 2005 Dec. PMID 16362768.",
      "Effectiveness of semax in acute period of hemispheric ischemic stroke (a clinical and electrophysiological study). Zh Nevrol Psikhiatr Im S S Korsakova. 1997. PMID 11517472.",
      "The efficacy of semax in the treatment of patients at different stages of ischemic stroke. Zh Nevrol Psikhiatr Im S S Korsakova. 2018. PMID 29798983.",
      "Influence of the N-terminus acetylation of Semax on copper(II) and zinc(II) coordination and biological activity. J Inorg Biochem. 2016 Nov. PMID 27586814.",
      "Semax, an analog of ACTH(4-7), regulates expression of immune response genes during ischemic brain injury in rats. Mol Genet Genomics. 2017 Jun. PMID 28255762.",
      "ACTH-like Peptides Compensate Rat Brain Gene Expression Profile Disrupted by Ischemia a Day After Experimental Stroke. Biomedicines. 2024 Dec 13. PMID 39767736.",
      "Antidepressant-like and antistress effects of the ACTH(4-10) synthetic analogs Semax and Melanotan II on male rats in a model of chronic unpredictable stress. Eur J Pharmacol. 2024 Dec 5. PMID 39442746.",
      "Semax peptide targets the mu opioid receptor gene Oprm1 to promote deubiquitination and functional recovery after spinal cord injury. Br J Pharmacol. 2025 Nov. PMID 40692165.",
      "All PMIDs confirmed via NCBI E-utilities esummary on 30 November 2026.",
    ],
  },
};
