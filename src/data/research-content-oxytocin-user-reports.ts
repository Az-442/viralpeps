import type { ResearchPageContent } from "./research-content-hmg-price";

// appended by Class D queue DAY 24 (2026-12-08, oxytocin, Lane C) — see class-d-article-queue.md
export const oxytocinUserReportsContent: Record<string, ResearchPageContent> = {
  "oxytocin-user-reports": {
    slug: "oxytocin-user-reports",
    compoundSlug: "oxytocin",
    pullQuote:
      "Oxytocin is the one peptide in this catalogue with a genuine approved medicine behind it, a large trial literature, and a black box warning. The reports you find online are about something else: a nasal spray bought from a shop, used daily, described in a sentence — 'it did nothing' — and almost never checked.",
    quickInfo: [
      { label: "Class", value: "Cyclic nonapeptide hormone — Cys-Tyr-Ile-Gln-Asn-Cys-Pro-Leu-Gly-NH2" },
      { label: "Molecular identity", value: "C43H66N12O12S2; 1007.2 g/mol; PubChem CID 439302; CAS 50-56-6" },
      { label: "Approved drug status", value: "ATC H01BB02, first approved 1980 — carries a black box warning" },
      { label: "Approved routes", value: "Oral, intravenous, intramuscular — no subcutaneous route on any label" },
      { label: "Routes users describe", value: "Nasal spray dominant; subcutaneous and sublingual reported" },
      { label: "Most common first-hand outcome", value: "\"It did nothing\" — the modal nasal report, not an outlier" },
      { label: "Most cited positive finding", value: "Kosfeld 2005 trust result — failed two registered replications" },
      { label: "UK discussion found", value: "None specific. Corpus is US and international, and thin" },
    ],
    sections: [
      {
        title: "The Reports Describe a Product With No Approved Precedent",
        body:
          "Start with what separates oxytocin from every other compound in this series. It is not a research reagent that later acquired a medicine. It is a licensed drug — approved since 1980, classified ATC H01BB02, carrying a black box warning on its US label — that was later sold as nasal sprays and research vials to people who are not in labour and not under obstetric supervision.\n\nThat inversion matters: a user report is almost never about the molecule that has the evidence. The approved medicine is given intravenously or intramuscularly. Subcutaneous oxytocin — the default for nearly everything else sold in a research vial — **does not appear as a route on any approved product**. A census of the US drug label database in September 2026 found eight modern analogues all sharing a subcutaneous route, and oxytocin listed oral, intravenous and intramuscular with no subcutaneous entry.\n\nSo a user describing what oxytocin did to them is usually describing a nasal spray, or less often a subcutaneous injection of a vial nobody independently tested. Neither is the preparation the trial literature is built on.\n\nEverything below is what public reports actually say, read against that gap. The [oxytocin compound page](/compounds/oxytocin) holds the identity reference; the [intranasal research summary](/research/oxytocin-nasal-spray-research-summary) covers the spray route.",
        table: {
          header: ["What users describe", "Approved-drug record", "Route studied in humans"],
          rows: [
            ["Nasal spray: \"did nothing\"", "No licensed nasal product in the US; spray is compounded or research-grade", "Intranasal used in large trials — well studied as a route, not as a product"],
            ["Subcutaneous: queasiness", "No subcutaneous route on any approved label", "No approved precedent"],
            ["Oral spray, sublingual, troche", "Oral route appears on labels", "Labelled for obstetric use, not behavioural use"],
            ["Calm, connection, sociability", "Not a labelled indication anywhere", "Intranasal social-cognition trials — mostly null on primary endpoints"],
            ["Memory problems after long use", "Boxed warning concerns fluid retention, not cognition", "Not studied at that duration"],
          ],
        },
      },
      {
        title: "What the Public Corpus Actually Contains",
        body:
          "The oxytocin user corpus in December 2026 is small, scattered and international — not the dense record that exists for the GLP-1s. A compound with this much scientific literature has surprisingly little first-hand consumer discussion, and what exists sits on general nootropic and peptide forums rather than a dedicated community.\n\nI assembled every publicly visible first-hand account I could open and read in full: fewer than ten distinct reports, from one peptide-forum thread spanning September and October 2026, a long-form retrospective on a drug-experience archive from 2017, and search-index excerpts from subreddits whose bodies I could not read. I have not quoted anything I could not open, and where a source was visible only as a snippet I say so rather than dressing it up as testimony.\n\n**No UK-specific oxytocin discussion was found at all.** The substantive accounts are American and international. Anyone claiming a UK user consensus for this compound is describing a search result rather than a community.\n\nThat shape is itself a finding: oxytocin is discussed far less than its reputation implies. It is a compound people ask about, not one they report on at length.",
      },
      {
        title: "The Modal Report Is a Negative, and It Is Specific",
        body:
          "The most repeated first-hand claim in the corpus is not euphoria. It is nothing happening.\n\nIn a peptide-forum thread running early September to early October 2026, a handful of posters discuss oxytocin and stacking it with PT-141. One, joining in October, describes trying oxytocin nasal spray years earlier for social stress and reporting that it did nothing — adding that a different anxiolytic peptide also did nothing, and theorising that sprays lose potency easily. Their guidance to a newcomer: a cheap pre-mixed spray probably would not be effective; mixing your own would.\n\nA second poster is equally direct: nasal oxytocin produced no effect, and subcutaneous oxytocin produced a feeling they summarise as queasy and gross. They add that PT-141 worked for them, after some nausea.\n\nTwo people, opposite routes, the same verdict at the level of effect. That is a small sample and it is not evidence about the molecule — but it is what the record looks like, and it is materially different from the impression the phrase 'the love hormone' gives.\n\nOne detail is worth pulling out, because it is the only mechanistic claim in the corpus a reader can check. **They attribute non-response to the spray degrading, not to the peptide failing.** Whether that is true is not established for oxytocin in any paper I could find. What is established is that a spray is a less controlled object than a vial — a pump, a preservative, a fill volume, time in a bathroom cabinet — and that no negative report specifies concentration, batch or product age. The [guide to reading a COA](/research/how-to-read-a-coa) sets out what documentation can and cannot tell you.",
      },
      {
        title: "The One Detailed Positive Account Ends Badly",
        body:
          "The richest first-hand report is a retrospective published on Erowid in July 2017, titled 'I Felt Very Good'. It deserves attention precisely because it is not a short forum post — it is a months-long self-observation by someone keeping notes.\n\nThe author describes starting a nasal spray in both nostrils each evening from around the age of sixty-five, to enable relationships and encourage her sexuality. She reports it worked for both: an intense relationship followed, plus extensive and satisfying sexual activity. She took a spray often during the day too, because she 'felt very good on it'. Side effects were immediate and trivial — a dripping nose and a brief sudden headache after inhalation.\n\nThen the account turns. After several months she noticed she was doing few other activities, staying in the garden and being 'more pleasant to others, easy with all' — which she frames as a change, not an improvement. Then her memory began fading: not remembering what had just happened, where she was, what she was doing. She says this became critical after more than six months and forced her to stop daily use. Her closing line is that this is a hormone and it is powerful.\n\nOne person, unverified, unable to rule out anything else across six months. But it is the only long-duration account in the corpus, it is internally consistent, and it describes a pattern a short study cannot detect: a gradual, subjectively pleasant narrowing of behaviour, then cognitive symptoms she attributes to the compound. Nothing in the literature I checked describes that constellation — which means nobody has looked for it at that duration, and the most thorough report we have is an n of one written by the participant.",
      },
      {
        title: "The Trust Result Users Still Assume Is Settled",
        body:
          "Most of the behavioural hope attached to oxytocin traces to one 2005 paper. Kosfeld and colleagues, in *Nature*, reported that intranasal oxytocin increased trust in an economic investment game. It is the founding citation of the field, repeated on every vendor page in this market, and the reason the compound is sold as a bonding agent.\n\nIt has not survived.\n\nA registered replication published in *Nature Human Behaviour* in 2020, with a design fixed in advance and statistical power above 95%, tested the specific condition the original relied on. It found no effect on trust in that condition. A registered report published in *Cortex* in 2026 tested a further 211 people and pooled the data with the 2020 study. Neither dataset showed that intranasal oxytocin increases trusting behaviour, and pooled equivalence testing across all 532 participants indicated any effect present is too small to be meaningful.\n\nThat is a striking reversal. The original finding came from a small study; the pooled evidence contradicting it is built on four times as many people. The literature did not produce a smaller effect — it demonstrated the effect is absent at a size anyone could care about.\n\nThe largest clinical trial runs parallel. SOARS-B, in the *New England Journal of Medicine* in October 2021, randomised 290 children and adolescents with autism spectrum disorder to intranasal oxytocin or placebo for 24 weeks. Social withdrawal improved 3.7 points on oxytocin and 3.5 on placebo — a difference of 0.2, P = 0.61 — with similar side effects. A 2026 meta-analysis of intranasal oxytocin and social interaction in autism spectrum disorder puts the field in the same place.\n\nNone of this makes the reports above false. It means those people are describing a compound whose most famous behavioural claim no longer has support, and had no way to know that when they bought it.",
      },
      {
        title: "The Appetite Findings Are the Live Ones, and Nobody Uses Them",
        body:
          "One area of oxytocin research produced a controlled result that survives scrutiny, and it is not the one the market sells.\n\nA randomised, placebo-controlled crossover study in *Obesity* in 2015 gave a single 24 IU intranasal dose to 25 fasting healthy men. After dosing, participants chose breakfast from a menu and were given double portions; the food eaten was weighed. Oxytocin reduced caloric intake with a preferential effect on fat intake and raised cholecystokinin, without altering reported appetite or the other appetite-regulating hormones measured. Resting energy expenditure was unchanged. There was a shift from carbohydrate toward fat utilisation, and improved insulin sensitivity.\n\nThe authors concluded sustained use in obesity warranted investigation. Two reviews followed — *Endocrine Practice* in 2016 and *Endocrine Reviews* in 2020 — both treating the metabolic effects as real but unresolved, neither recommending the compound.\n\nHere is the gap. Not one report in the corpus describes using oxytocin for appetite or fat intake. The single use case with a controlled human result behind it is the one nobody mentions. The threads describe instead stacking it with PT-141 and a cognitive peptide to offset the anhedonia people report from GLP-1 drugs — a different hypothesis, with no trial behind it, from one poster who says none of the compounds produce a dramatic effect and any benefit is cumulative.\n\nThat divergence is the most useful thing in the record: the user market and the research literature are on separate tracks, and what people buy oxytocin for is not what anyone tested it for.",
      },
      {
        title: "What the Reports Are Worth, and What They Are Not",
        body:
          "A corpus this thin tempts two opposite errors: treating a handful of posts as evidence about the molecule, or dismissing them as noise. Neither is right.\n\nThe reports cannot tell you whether the compound works. No author verified what was in the vial or spray, recorded concentration, batch or how long a product had been open, or ran against a placebo. One report is retrospective and years old; the forum evidence is five posts on one thread. Under those conditions, feeling calmer is compatible with the compound, with expectation, with a good month, and with the fact that people who post have something to say.\n\nWhat the reports can tell you is what people are doing. The modal outcome is a negative, and it distinguishes nasal from subcutaneous, calling the latter physically unpleasant. The one detailed account describes a positive response that narrowed over months and ended with memory symptoms. The behavioural claim the market is built on has failed replication. And the metabolic finding with a real result behind it is absent from the discussion entirely.\n\nEach of those is a fact about the market rather than one person's experience. What a reader can act on is not a report at all — it is the identity of what is in the container, because an unconfirmed product makes every report above untestable, including any you might write. The [reconstitution guide](/research/peptide-reconstitution-guide) covers why handling and storage change how much of a labelled dose is delivered. For a compound with a far denser user record, the [GHK-Cu user reports](/research/ghk-cu-user-reports) show what a large corpus looks like — and why size alone does not make it evidence.",
        subsections: [
          {
            title: "Is 'it did nothing' the most common oxytocin report?",
            body:
              "In the corpus I could read in full, yes. Both posters who described nasal use reported no effect, and the one who described subcutaneous use reported only queasiness. That is a sample of two, so it establishes a pattern in the record rather than a rate. What can be said more firmly is that detailed positive accounts are rarer than negatives and older, and almost nobody reports a dramatic acute effect of the kind the marketing implies.",
          },
          {
            title: "Do UK users report anything different?",
            body:
              "No UK-specific oxytocin user discussion was found. The substantive accounts are American and international. The UK situation is a different problem: oxytocin is a prescription-only medicine here, so research-grade vials and sprays sold to a UK audience are not the licensed product and carry none of its oversight. The market pages on this site compare suppliers, not user consensus.",
          },
        ],
      },
      {
        title: "A Note on What This Article Is",
        body:
          "*This article summarises claims made publicly by users of research peptides. ViralPeps has not verified any individual report, does not endorse any claim made in them, and presents them solely as a record of what is being said. Products discussed are research reagents sold for laboratory use only. They are not medicines, are not authorised for human use in the UK, and nothing here is medical advice.*\n\n*Oxytocin is a prescription-only medicine in the UK. The reports above concern research-grade and compounded products bought outside that framework — the difference between a product with a label, a route and a warning, and one without any of the three.*",
      },
    ],
    faq: [
      {
        question: "What do most oxytocin user reports actually describe?",
        answer:
          "In the corpus that could be read in full, the most common report is a negative — nasal spray producing no discernible effect. One poster who tried subcutaneous oxytocin described feeling queasy rather than any social or emotional change. Detailed positive accounts exist but are fewer and older. No report specifies concentration, batch or product age, and none ran against a placebo, so they describe experience rather than establish effect.",
      },
      {
        question: "Did the famous oxytocin trust study replicate?",
        answer:
          "No. The 2005 Kosfeld study in Nature reported that intranasal oxytocin increased trust in an economic game. A registered replication in Nature Human Behaviour in 2020, powered above 95%, found no effect in the condition the original relied on. A 2026 registered report in Cortex added 211 participants and pooled the data with the 2020 study; across 532 people, equivalence testing indicated any effect is too small to be meaningful.",
      },
      {
        question: "Is oxytocin approved for nasal or subcutaneous use?",
        answer:
          "No. Approved oxytocin products are labelled for oral, intravenous and intramuscular use, and the drug carries a black box warning. A census of the US label database found no approved product with a subcutaneous route. Nasal oxytocin is widely used in research trials but is not a licensed nasal product in the US, and sprays and vials sold to consumers are compounded or research-grade material outside that approval.",
      },
      {
        question: "Is there any oxytocin research that held up?",
        answer:
          "The metabolic findings have a controlled result behind them. A 2015 randomised placebo-controlled crossover study in Obesity gave a single 24 IU intranasal dose to 25 fasting healthy men and found reduced caloric intake with a preferential effect on fat intake, raised cholecystokinin, no change in resting energy expenditure, and improved insulin sensitivity. Reviews in 2016 and 2020 treated the metabolic effects as real but unresolved. Notably, none of the user reports read for this article describe using oxytocin for appetite.",
      },
      {
        question: "Can oxytocin cause memory problems?",
        answer:
          "There is no trial evidence either way, and no study has examined long-duration daily use in the population the reports describe. One detailed retrospective account describes several months of daily nasal use followed by progressive memory difficulty the author attributed to the compound, which led her to stop. That is a single self-observed case and cannot establish causation. It is included because it is the only long-duration account in the public record, not because it is proof.",
      },
    ],
    references: [
      "PubChem Compound CID 439302 (Oxytocin) — C43H66N12O12S2, 1007.2 g/mol. https://pubchem.ncbi.nlm.nih.gov/compound/439302",
      "ChEMBL CHEMBL395429 (Oxytocin, approved drug) — ATC H01BB02, max phase 4, first approval 1980, black box warning present. https://www.ebi.ac.uk/chembl/compound_report_card/CHEMBL395429/",
      "Kosfeld M, Heinrichs M, Zak PJ, Fischbacher U, Fehr E. Oxytocin increases trust in humans. Nature. 2005;435(7042):673-676. PMID 15931222.",
      "Declerck CH et al. A registered replication study on oxytocin and trust. Nat Hum Behav. 2020 Jun. PMID 32514040.",
      "Absence of a meaningful effect of intranasal oxytocin on trusting behavior: a registered report with pooled equivalence testing. Cortex. 2026 May. PMID 41880977.",
      "Sikich L et al. Intranasal Oxytocin in Children and Adolescents with Autism Spectrum Disorder. N Engl J Med. 2021;385(16):1460-1473. PMID 34644471.",
      "The Effect of Intranasal Oxytocin on Social Interaction in Adults and Children With Autism Spectrum Disorders: A Systematic Review and Meta-analysis. Alpha Psychiatry. 2026 Aug. PMID 42694606.",
      "Lawson EA, Marengi DA, DeSanti RL, Holmes TM, Schoenfeld DA, Tolley CJ. Oxytocin reduces caloric intake in men. Obesity (Silver Spring). 2015;23(5):950-956. PMID 25865294.",
      "Metabolic Effects of Oxytocin. Endocr Rev. 2020 Apr 1. PMID 31803919.",
      "Oxytocin — an emerging treatment for obesity and dysglycemia: review of randomized controlled trials and cohort studies. Endocr Pract. 2016 Jul. PMID 27018619.",
      "Peptide Critic Community, 'Oxytocin' thread, posts dated 4 September to 6 October 2026. Accessed 10 December 2026. Paraphrased only; participants not named.",
      "Fellie. 'I Felt Very Good: An Experience with Oxytocin (exp110791)'. Erowid.org. Published 27 July 2017. Accessed 10 December 2026.",
      "Route census of openFDA drug label database for twelve peptide molecules, read 19 September 2026 — oxytocin listed oral, intravenous and intramuscular, no subcutaneous entry; eight comparator analogues listed subcutaneous.",
    ],
  },
};
