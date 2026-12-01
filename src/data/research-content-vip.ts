import type { ResearchPageContent } from "./research-content-hmg-price";

// appended by Class C queue day 20 (VIP) — see class-c-article-queue.md
export const vipContent: Record<string, ResearchPageContent> = {
  "vip-research-guide": {
    slug: "vip-research-guide",
    compoundSlug: "vip",
    pullQuote:
      "VIP is the rare research peptide with genuine human trial data — and one of those trials was a phase 3 that failed. The chemistry is fully characterised, the sequence is public in UniProt, and two UK vendors still print the wrong molecular formula for it. That gap between what is documented and what is published is the whole story.",
    quickInfo: [
      { label: "Compound", value: "Vasoactive intestinal peptide (VIP); INN aviptadil" },
      { label: "Residues", value: "28, C-terminally amidated" },
      {
        label: "Sequence",
        value: "HSDAVFTDNYTRLRKQMAVKKYLNSILN (UniProt P01282, residues 125–152)",
      },
      { label: "Molecular formula", value: "C₁₄₇H₂₃₇N₄₃O₄₃S (ChEMBL CHEMBL1981592)" },
      { label: "Molecular weight", value: "3326.84 g/mol average" },
      { label: "CAS", value: "Not verified for this article — omitted deliberately" },
      { label: "Receptors", value: "VPAC1, VPAC2 (class II GPCRs); weak at PAC1" },
      { label: "Blood half-life", value: "~2 minutes" },
      { label: "Highest clinical phase", value: "Phase 3 (max_phase = 3 in ChEMBL); approved nowhere" },
      { label: "Status", value: "Research use only; not a licensed medicine in any jurisdiction" },
    ],
    sections: [
      {
        title: "Two Minutes Is the Whole Problem",
        body:
          "Most peptides on this site are hard to characterise because nobody has done the work. VIP is the opposite: it was characterised thoroughly, half a century ago, and the characterisation is the reason it is difficult to use.\n\nVasoactive intestinal peptide has a blood half-life of roughly **two minutes**. That figure appears in almost every description of the compound, usually as a single unattributed sentence, and it is the most important number on the page — because it explains almost everything else about how VIP behaves in research and why the synthetic analogues that exist were built the way they were built.\n\nA two-minute half-life is not an accident of assay design. VIP is a 28-residue peptide with a free N-terminus and several dibasic cleavage sites, and it is dismantled by the same two enzyme families that dismantle most regulatory peptides: dipeptidyl peptidase IV (DPP-4) and neutral endopeptidase. This is not speculation — it is the explicit design premise of a 2006 medicinal-chemistry paper (Clairmont et al., *J Med Chem*, PMID 17149884) that engineered a VPAC2 agonist specifically to *impart DPP-4 stability*. You do not engineer resistance to an enzyme the peptide is not vulnerable to.\n\nSo the honest summary of VIP as a research material is this: the molecule is fully defined, its pharmacology is unusually well mapped, it has real human trial data — and the material in a vial has a working window measured in minutes unless it is protected, modified, or delivered by a route that bypasses the circulation. Any vendor page that lists a half-life and then describes a dosing schedule as if the two facts sat comfortably together has not engaged with the number.\n\nThe [VIP compound page](/compounds/vip) lists what UK suppliers currently advertise, including the presentation formats — powder and, in at least one case, a nasal spray — that exist precisely because the half-life makes ordinary handling difficult. What follows is what the primary literature and the chemical registries actually establish.",
      },
      {
        title: "What VIP Actually Is — Chemistry and Provenance",
        body:
          "VIP was isolated in 1970 by Sami Said and Viktor Mutt from porcine small intestine as a polypeptide with unusually broad biological activity (Said & Mutt, *Science*, 1970; PMID 5450698). The name reflects the first activity observed — vasodilation in the gut — and has been misleading ever since, because VIP is not primarily a gut hormone.\n\n**The sequence is public and unambiguous.** UniProt P01282 annotates the mature human peptide at residues 125–152 of the 170-residue preproprotein:\n\n> **H-S-D-A-V-F-T-D-N-Y-T-R-L-R-K-Q-M-A-V-K-K-Y-L-N-S-I-L-N-NH₂**\n\nThe C-terminal amide matters and is routinely omitted. It is not cosmetic: the amide is part of what the mass spectrometer should report, and a supplier quoting a mass without specifying amide or free acid has given you an incomplete identity.\n\n**The same precursor yields a second peptide nobody discusses.** Prepro-VIP also produces PHM-27 (human, residues 81–107: HADGVFTSDFSKLLGQLSAKKYLESLM), a 27-residue peptide of the same family. It shares the N-terminal region with VIP's own upstream flank and is close enough in composition to be a real confounder in a busy chromatogram. No UK supplier page reviewed for this article mentions PHM-27 at all. If you are reading a mass-spec trace rather than a certificate, knowing that a second related peptide comes from the same gene is not pedantry.\n\n**The gene** is *VIP*, on chromosome 6q25.2 (Entrez 7432, Ensembl ENSG00000146469). VIP belongs to the glucagon/secretin superfamily and is the endogenous ligand for the class II G protein-coupled receptors VPAC1 and VPAC2.",
      },
      {
        title: "The Formula Two UK Vendors Get Wrong",
        body:
          "This is the single most checkable error in the VIP market, and it is on sale right now.\n\n**The correct molecular formula for the amidated 28-mer is C₁₄₇H₂₃₇N₄₃O₄₃S**, average mass 3326.84 g/mol. That is the value held in ChEMBL (CHEMBL1981592, pref_name AVIPTADIL), which also stores the identical sequence and a USAN cross-reference. Calculated directly from the UniProt sequence with a C-terminal amide, the same formula follows — four independent routes, one answer.\n\nNow look at what is published. One well-known UK supplier lists **C₁₄₇H₂₃₈N₄₄O₄₂S**, mass 3325.8. Another lists **C₁₄₇H₂₃₇N₄₃O₄₂S**, mass 3326.8. Both are wrong, and both are wrong in a way that survives a careless glance, because each computes to within about one dalton of the true mass.\n\nThe nature of the error is instructive. The difference between the correct formula and **C₁₄₇H₂₃₇N₄₃O₄₂S** is exactly one oxygen: the vendors have written the C-terminal **free acid** oxygen count into a molecule that terminates in an **amide**. An amide terminus is −CONH₂; a free acid is −COOH. They differ by one O and one H, and the amide has one extra N. The first vendor's version has the N count inflated by one and the O count short by one; the second has the H count right, the O count short, and the N count right. Neither matches the amide. Neither matches the free acid either.\n\nNone of this changes what the vial contains — a supplier's specification sheet is not the molecule. What it changes is your inference about how carefully the specification was produced. If the formula was copied rather than calculated, the rest of the specification deserves the same scrutiny.\n\n**CAS: not verified here, and therefore not printed.** The Common Chemistry Registry API returned an authorisation error during this research, and PubChem was returning HTTP 503 throughout. A CAS number of 37221-79-7 appears on supplier pages, but that is a vendor's assertion, not a registry confirmation, and this site does not print a registry number it has not checked against a registry. The field is omitted rather than filled with a plausible-looking string. Treat any CAS on a peptide vendor page as unconfirmed until you have resolved it yourself.",
        table: {
          header: ["Field", "Correct value", "Vendor A", "Vendor B"],
          rows: [
            ["Formula", "C₁₄₇H₂₃₇N₄₃O₄₃S", "C₁₄₇H₂₃₈N₄₄O₄₂S", "C₁₄₇H₂₃₇N₄₃O₄₂S"],
            ["Mass (g/mol)", "3326.84", "3325.8", "3326.8"],
            ["C-terminal group implied", "Amide (−CONH₂)", "Neither", "Free acid (−COOH)"],
            ["Source of correct value", "ChEMBL CHEMBL1981592", "—", "—"],
          ],
        },
      },
      {
        title: "The Receptor Chain, Step by Step",
        body:
          "VIP binds two class II GPCRs — **VPAC1** and **VPAC2** — with high affinity, and is a much weaker agonist at the PAC1 receptor, which is the preferred receptor for the related peptide PACAP (Harmar et al., *Br J Pharmacol*, 2012; IUPHAR review 1; PMID 22289055). The IUPHAR review is the correct citation for receptor nomenclature and function, and it is worth noting that our own earlier VIP page cited a different PMID for it that does not resolve — see the note at the end of this section.\n\nBoth VPAC receptors couple principally to Gs, raising intracellular cAMP. That much is in every vendor description. What the vendor descriptions omit is the actual downstream chain, which is specific and worth knowing because it is the difference between \"VIP regulates circadian rhythm\" and an account of *how*.\n\nIn suprachiasmatic nucleus neurons, VPAC2 activation drives cAMP → protein kinase A → phosphorylation of CREB. The *Per1* and *Per2* promoters contain cAMP-response elements, so phospho-CREB binds them directly and drives clock-gene transcription. VIP is thus not a general \"circadian modulator\" acting vaguely on the SCN; it is the synchronising signal that couples individual SCN cellular oscillators into a coherent population rhythm, and it does so through a transcriptional mechanism that has been mapped in detail. A 2026 organotypic SCN culture study (Han et al., *Adv Sci*, PMID 41536242) is the most recent experimental treatment of this, in a system designed specifically to isolate VIP's contribution to network-level rhythm.\n\nThat gap — broad claim, no mechanism — is the single largest omission across the UK vendor pages for this compound. Every one says \"circadian rhythm regulation\". None sets out the VPAC2 → cAMP → PKA → CREB → *Per* axis.\n\n**A correction to our own earlier page.** The existing VIP Research Summary on this site cited two PMIDs that do not check out: 4319749, presented as Said & Mutt 1970 (it actually resolves to a 1970 paper on bullous pemphigoid), and 22239206 for the Harmar review (no result). The correct PMIDs are 5450698 and 22289055, both verified against PubMed for this article.",
      },
      {
        title: "Where the Human Evidence Actually Stands",
        body:
          "VIP has more human data than most peptides in the research market. That is a genuine advantage and it should be stated plainly — but the record is mixed, and the mixed part is almost never mentioned on commercial pages.\n\n**Positive, small, open-label.** Inhaled VIP in pulmonary hypertension produced modest, selective, short-lived pulmonary vasodilation in 20 patients (Leuchte et al., *Eur Respir J*, 2008; PMID 18978135). Inhaled VIP in active sarcoidosis, again 20 patients, was well tolerated, reduced TNF-α production by lung lavage cells, and increased regulatory T cells (Prasse et al., *Am J Respir Crit Care Med*, 2010; PMID 20442436). Both are real, both are small, and neither had a placebo arm capable of separating VIP's effect from the effect of inhaling anything at all.\n\n**Positive, different compound, same receptor.** An inhaled VPAC2-selective agonist produced bronchodilation in patients with stable asthma (Lindén et al., *Thorax*, 2003; PMID 12612296). This is worth separating out because the molecule tested was a receptor agonist, not VIP itself. It establishes that the VPAC2 bronchodilator mechanism is real in humans. It does not establish anything about VIP as a therapeutic.\n\n**Negative, large, randomised.** The TESICO trial tested intravenous aviptadil — the INN for synthetic VIP — plus remdesivir in COVID-19-associated hypoxaemic respiratory failure. It was randomised and placebo-controlled, and it **did not improve 90-day outcomes** (Brown et al., *Lancet Respir Med*, 2023; PMID 37348524). This is the largest and best-controlled human test VIP has ever had, and it failed. No UK vendor page reviewed for this article mentions it.\n\n**Mechanism, animal and in vitro.** The anti-inflammatory and tolerogenic case rests on a substantial preclinical literature — Gonzalez-Rey's 2007 review of VIP in autoimmune therapy (PMID 17934101) is the standard entry point, and the Treg-recruitment work (Gallino et al., *Front Immunol*, 2019; PMID 31969877) is representative of the direction. All of it is animal or cell-based.",
        table: {
          header: ["Study", "Design", "n", "Result"],
          rows: [
            ["Leuchte 2008 (PMID 18978135)", "Open-label, inhaled", "20", "Modest, short-lived pulmonary vasodilation"],
            ["Prasse 2010 (PMID 20442436)", "Open-label, inhaled", "20", "↓TNF-α, ↑Tregs, well tolerated"],
            ["Lindén 2003 (PMID 12612296)", "VPAC2 agonist, inhaled", "—", "Bronchodilation in stable asthma"],
            ["TESICO 2023 (PMID 37348524)", "Randomised, placebo-controlled, IV", "Large", "No improvement at 90 days"],
          ],
        },
      },
      {
        title: "The Claims the Evidence Does Not Support",
        body:
          "Three claims recur in the UK market and none of them survives contact with the literature.\n\n**\"CIRS.\"** At least one UK supplier names chronic inflammatory response syndrome as a primary research target. CIRS is a contested construct — it is not a recognised diagnosis in mainstream medicine and it has no entry in the standard disease ontologies. More to the point, there is no controlled trial of VIP in CIRS indexed in PubMed. The association is asserted, not evidenced. The most careful competitor page reviewed for this article states this outright rather than repeating the claim.\n\n**\"Neuroprotective.\"** This appears on essentially every page. The preclinical basis is real — VIP is neuroprotective in animal models of injury, and the mechanism is usually attributed to anti-inflammatory and trophic signalling. But there is no human neuroprotection trial. \"Demonstrated neuroprotective effects in models of neuronal injury\" is defensible. \"Neuroprotective\" as a product attribute is not.\n\n**\"Safe because the half-life is short.\"** One description on this site previously made this argument, and it is worth retracting clearly: a short half-life limits the *duration* of an effect, not the *nature* of it. A peptide that produces transient hypotension at a given concentration produces exactly that hypotension for exactly as long as it is present. Rapid clearance is a pharmacokinetic fact; it is not a safety margin, and it does not substitute for a toxicology dataset.\n\nThe honest position is that VIP's human safety record comes from small inhaled studies plus one large intravenous trial, all in disease populations, none in healthy volunteers, and none designed to characterise safety in the sense a laboratory would need.",
      },
      {
        title: "How to Evaluate VIP Material",
        body:
          "A short protocol, ordered so that the cheapest checks come first.\n\n**First, confirm the formula.** C₁₄₇H₂₃₇N₄₃O₄₃S. If the specification sheet says C₁₄₇H₂₃₈N₄₄O₄₂S or C₁₄₇H₂₃₇N₄₃O₄₂S, the document was not calculated. That does not automatically condemn the material — but it does mean the rest of the sheet is unverified copy.\n\n**Second, confirm the amide.** The certificate should report a mass consistent with the C-terminally amidated 28-mer (~3326.8 average), and the sequence should terminate in -Asn-NH₂, not -Asn-OH. A free-acid product is a different molecule with different stability.\n\n**Third, look for PHM-27 in the trace.** A chromatogram that shows a substantial secondary peak near the main one may be showing the precursor's other peptide. It is a cheap sanity check that costs nothing and that no supplier page will prompt you to make.\n\n**Fourth, treat the half-life as a handling constraint, not a marketing feature.** Two minutes in circulation is the number. Whatever the study design, the material's working window is set by it, and any protocol that assumes otherwise is assuming the analogue's properties for the native peptide.\n\n**Fifth, read the stability guidance closely.** VIP contains a methionine at position 17. Methionine oxidises, and oxidation changes the mass by 16 Da per residue. Suppliers that specify storage at −20 °C, protection from light and avoidance of vigorous shaking are describing a real liability. Suppliers that do not are not.\n\nThe general method for reading a certificate is in the [COA reading guide](/research/how-to-read-a-coa), and the handling and reconstitution background is in the [reconstitution guide](/research/peptide-reconstitution-guide). Readers working across the neuropeptide set will find the [Semax research guide](/research/semax-deep-dive) a useful contrast — a peptide with a related but distinct pharmacology and a very different evidence file.",
      },
    ],
    faq: [
      {
        question: "Is VIP a peptide or a hormone?",
        answer:
          "Both, and the distinction is not useful here. Vasoactive intestinal peptide is a 28-amino-acid peptide that functions as a neurotransmitter in the enteric and central nervous systems and as a hormone-like regulator elsewhere. It is the endogenous ligand for the VPAC1 and VPAC2 receptors. Its INN, used for the synthetic pharmaceutical form, is aviptadil.",
      },
      {
        question: "What is VIP's molecular weight?",
        answer:
          "3326.84 g/mol average for the C-terminally amidated 28-residue human peptide, formula C147H237N43O43S, as held in ChEMBL (CHEMBL1981592) and as calculated from the UniProt P01282 sequence. Two UK supplier pages currently print different formulas — C147H238N44O42S and C147H237N43O42S — and neither is correct.",
      },
      {
        question: "Why does VIP have such a short half-life?",
        answer:
          "About two minutes in blood. VIP is cleaved by dipeptidyl peptidase IV and neutral endopeptidase, the same enzyme families that clear most regulatory peptides. The 2006 engineering paper that produced a DPP-4-resistant VPAC2 agonist exists precisely because the native peptide is vulnerable to that enzyme.",
      },
      {
        question: "Has VIP been tested in humans?",
        answer:
          "Yes, more than most research peptides. Two small open-label inhaled studies (pulmonary hypertension, n=20; sarcoidosis, n=20) reported positive findings. The large randomised TESICO trial of intravenous aviptadil in COVID-19 respiratory failure did not improve 90-day outcomes. VIP is approved nowhere and its highest clinical phase is 3.",
      },
      {
        question: "Does ViralPeps sell VIP?",
        answer:
          "No. ViralPeps is a comparison and research-information site. It does not sell peptides, does not issue certificates of analysis, and does not verify supplier documentation. The compound page lists what UK suppliers advertise so that prices and specifications can be compared; the material is sold by those suppliers for laboratory research use only.",
      },
    ],
    references: [
      "Said SI, Mutt V. Polypeptide with broad biological activity: isolation from small intestine. Science. 1970 Sep 18. PMID 5450698.",
      "Harmar AJ, et al. Pharmacology and functions of receptors for vasoactive intestinal peptide and pituitary adenylate cyclase-activating polypeptide: IUPHAR review 1. Br J Pharmacol. 2012 May;166:4-17. PMID 22289055.",
      "Gonzalez-Rey E, et al. Emerging roles of vasoactive intestinal peptide: a new approach for autoimmune therapy. Ann Rheum Dis. 2007 Nov;66 Suppl 3:iii70-6. PMID 17934101.",
      "Leuchte HH, et al. Inhalation of vasoactive intestinal peptide in pulmonary hypertension. Eur Respir J. 2008 Nov;32:1289-94. PMID 18978135.",
      "Prasse A, et al. Inhaled vasoactive intestinal peptide exerts immunoregulatory effects in sarcoidosis. Am J Respir Crit Care Med. 2010 Aug 15;182:540-8. PMID 20442436.",
      "Brown SM, et al. Intravenous aviptadil and remdesivir for treatment of COVID-19-associated hypoxaemic respiratory failure in the USA (TESICO): a randomised, placebo-controlled trial. Lancet Respir Med. 2023 Sep;11:791-803. PMID 37348524.",
      "Lindén A, et al. Bronchodilation by an inhaled VPAC(2) receptor agonist in patients with stable asthma. Thorax. 2003 Mar;58:217-21. PMID 12612296.",
      "Gallino L, et al. VIP Promotes Recruitment of Tregs to the Uterine-Placental Interface During the Peri-Implantation Period to Sustain a Tolerogenic Microenvironment. Front Immunol. 2019;10:2907. PMID 31969877.",
      "Clairmont KB, et al. Engineering of a VPAC2 receptor peptide agonist to impart dipeptidyl peptidase IV stability and enhance in vivo glucose disposal. J Med Chem. 2006 Dec 14. PMID 17149884.",
      "Han K, et al. An Automated Organotypic SCN Culture System Revealing Novel Insights into VIP Regulation of Circadian Rhythm. Adv Sci (Weinh). 2026 Feb;13:e11069. PMID 41536242.",
      "UniProt P01282 (VIP_HUMAN) — mature Vasoactive Intestinal Peptide annotated at residues 125-152; PHM-27 at 81-107; PHV-42 at 81-122. Accessed 1 December 2026.",
      "ChEMBL CHEMBL1981592 (AVIPTADIL) — sequence HSDAVFTDNYTRLRKQMAVKKYLNSILN, full_molformula C147H237N43O43S, full_mwt 3326.84, max_phase 3.0, USAN cross-reference. Accessed 1 December 2026.",
      "All PMIDs confirmed via NCBI E-utilities esummary on 1 December 2026. CAS 37221-79-7 could not be confirmed against a primary registry (PubChem HTTP 503 throughout; CAS Common Chemistry API unauthorised) and is therefore omitted.",
    ],
  },
};
