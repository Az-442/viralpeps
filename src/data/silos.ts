import { RETA_SPOKES, getRetaStats, type RetaStats } from "@/data/retatrutide-silo";
import { TIRZ_SPOKES, getTrizStats, type TrizStats } from "@/data/tirzepatide-silo";
import { SEMA_SPOKES, getSemaStats, type SemaStats } from "@/data/semaglutide-silo";
import { SEMAX_SPOKES, getSemaxStats, type SemaxStats } from "@/data/semax-silo";
import { SELANK_SPOKES, getSelankStats, type SelankStats } from "@/data/selank-silo";
import {
  IPAMORELIN_SPOKES,
  getIpamorelinStats,
  type IpamorelinStats,
} from "@/data/ipamorelin-silo";
import { MOTS_C_SPOKES, getMotsCStats, type MotsCStats } from "@/data/mots-c-silo";
import {
  BPC_157_SPOKES,
  getBpcStats,
  type BpcStats,
} from "@/data/bpc-157-silo";
import { GHK_CU_SPOKES, getGhkStats, type GhkStats } from "@/data/ghk-cu-silo";
import { TB_500_SPOKES, getTbStats, type TbStats } from "@/data/tb-500-silo";
import {
  IGF_1_LR3_SPOKES,
  getIgfStats,
  type IgfStats,
} from "@/data/igf-1-lr3-silo";
import { TESA_SPOKES, getTesaStats, type TesaStats } from "@/data/tesamorelin-silo";
import { NAD_SPOKES, getNadStats, type NadStats } from "@/data/nad-plus-silo";
import {
  BAC_SPOKES,
  getBacStats,
  type BacStats,
} from "@/data/bacteriostatic-water-silo";
import { SS_31_SPOKES, getSs31Stats, type Ss31Stats } from "@/data/ss-31-silo";
import {
  SERMORELIN_SPOKES,
  getSermorelinStats,
  type SermorelinStats,
} from "@/data/sermorelin-silo";
import { AOD_SPOKES, getAodStats, type AodStats } from "@/data/aod-9604-silo";
import { PT141_SPOKES, getPt141Stats, type Pt141Stats } from "@/data/pt-141-silo";
import { MAZ_SPOKES, getMazStats, type MazStats } from "@/data/mazdutide-silo";
import { SURV_SPOKES, getSurvStats, type SurvStats } from "@/data/survodutide-silo";
import { HCG_SPOKES, getHcgStats, type HcgStats } from "@/data/hcg-silo";
import {
  TA1_SPOKES,
  getTa1Stats,
  type Ta1Stats,
} from "@/data/thymosin-alpha-1-silo";
import { OX_SPOKES, getOxStats, type OxStats } from "@/data/oxytocin-nasal-spray-silo";
import { CJC_SPOKES, getCjcStats, type CjcStats } from "@/data/cjc-1295-silo";
import {
  CJC_IPA_SPOKES,
  getCjcIpaStats,
  type CjcIpaStats,
} from "@/data/cjc-1295-ipamorelin-silo";
import { HMG_SPOKES, getHmgStats, type HmgStats } from "@/data/hmg-silo";
import { MT2_SPOKES, getMt2Stats, type Mt2Stats } from "@/data/melanotan-ii-silo";
import { GLOW_SPOKES, getGlowStats, type GlowStats } from "@/data/glow-silo";
import { GHRP2_SPOKES, getGhrp2Stats, type Ghrp2Stats } from "@/data/ghrp-2-silo";
import { GHRP6_SPOKES, getGhrp6Stats, type Ghrp6Stats } from "@/data/ghrp-6-silo";
import { DSIP_SPOKES, getDsipStats } from "@/data/dsip-silo";
import { HEX_SPOKES, getHexStats, type HexStats } from "@/data/hexarelin-silo";
import { AICAR_SPOKES, getAicarStats } from "@/data/aicar-silo";
import { FOLLI_SPOKES, getFolliStats } from "@/data/follistatin-344-silo";
import { KLOW_SPOKES, getKlowStats, type KlowStats } from "@/data/klow-silo";
import { SNAP8_SPOKES, getSnap8Stats, type Snap8Stats } from "@/data/snap-8-silo";
import {
  FRAG_SPOKES,
  getFragStats,
  type FragStats,
} from "@/data/fragment-176-191-silo";

/**
 * Silo registry — the SINGLE list of which compounds have a live silo.
 * The /compound-guides hub index, cross-links and sitemap all read from here.
 *
 * Add a compound here only once its spokes are live (200 + real content).
 */

export interface SiloStats {
  suppliers: number;
  products: number;
  minPrice: number;
  maxPrice: number;
  avgPrice: number;
  bestPerMg: number | null;
  topTrustScore: number | null;
  packs: number;
}

export interface SiloSpoke {
  slug: string;
  num: string;
  title: string;
  desc: string;
  icon: string;
  metric: string;
  badge?: string;
}

export interface Silo {
  /** Compound slug under /compounds/[slug] (the hub). */
  compoundSlug: string;
  /** Display name. */
  name: string;
  /** Short blurb for the hub index card. */
  blurb: string;
  spokes: readonly SiloSpoke[];
  getStats: () => SiloStats;
  /** Spoke content slug prefix = the route lives at /compound-guides/<spoke.slug>. */
}

export const SILOS: Silo[] = [
  {
    compoundSlug: "retatrutide",
    name: "Retatrutide",
    blurb:
      "Triple GIP/GLP-1/glucagon agonist buying guides — where to buy, cheapest price per mg, full comparison and TrustScore rankings.",
    spokes: RETA_SPOKES as unknown as SiloSpoke[],
    getStats: () => getRetaStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "tirzepatide",
    name: "Tirzepatide",
    blurb:
      "Dual GIP/GLP-1 agonist buying guides — verified UK suppliers, lowest price per mg, full price comparison and TrustScore rankings.",
    spokes: TIRZ_SPOKES as unknown as SiloSpoke[],
    getStats: () => getTrizStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "semaglutide",
    name: "Semaglutide",
    blurb:
      "GLP-1 receptor agonist buying guides — verified UK suppliers, lowest price per mg, full price comparison and TrustScore rankings.",
    spokes: SEMA_SPOKES as unknown as SiloSpoke[],
    getStats: () => getSemaStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "semax",
    name: "Semax",
    blurb:
      "ACTH(4-10) heptapeptide buying guides — verified UK suppliers, lowest price per mg, full price comparison and TrustScore rankings.",
    spokes: SEMAX_SPOKES as unknown as SiloSpoke[],
    getStats: () => getSemaxStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "selank",
    name: "Selank",
    blurb:
      "Tuftsin-analogue heptapeptide buying guides — verified UK suppliers, lowest price per mg, full price comparison and TrustScore rankings.",
    spokes: SELANK_SPOKES as unknown as SiloSpoke[],
    getStats: () => getSelankStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "ipamorelin",
    name: "Ipamorelin",
    blurb:
      "Selective growth hormone secretagogue buying guides — verified UK suppliers, lowest price per mg, full price comparison and TrustScore rankings.",
    spokes: IPAMORELIN_SPOKES as unknown as SiloSpoke[],
    getStats: () => getIpamorelinStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "mots-c",
    name: "MOTS-c",
    blurb:
      "Mitochondrial-derived peptide buying guides — verified UK suppliers, lowest price per mg, full price comparison and TrustScore rankings.",
    spokes: MOTS_C_SPOKES as unknown as SiloSpoke[],
    getStats: () => getMotsCStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "bpc-157",
    name: "BPC-157",
    blurb:
      "Body Protection Compound 157 buying guides — verified UK suppliers, lowest price per mg, full price comparison and TrustScore rankings.",
    spokes: BPC_157_SPOKES as unknown as SiloSpoke[],
    getStats: () => getBpcStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "ghk-cu",
    name: "GHK-Cu",
    blurb:
      "Copper tripeptide buying guides — verified UK suppliers, lowest price per mg, full price comparison and TrustScore rankings.",
    spokes: GHK_CU_SPOKES as unknown as SiloSpoke[],
    getStats: () => getGhkStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "tb-500",
    name: "TB-500",
    blurb:
      "Thymosin beta-4 fragment buying guides — verified UK suppliers, lowest price per mg, full price comparison and TrustScore rankings.",
    spokes: TB_500_SPOKES as unknown as SiloSpoke[],
    getStats: () => getTbStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "igf-1-lr3",
    name: "IGF-1 LR3",
    blurb:
      "Long R3 insulin-like growth factor-1 buying guides — verified UK suppliers, lowest price per mg, full price comparison and TrustScore rankings.",
    spokes: IGF_1_LR3_SPOKES as unknown as SiloSpoke[],
    getStats: () => getIgfStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "tesamorelin",
    name: "Tesamorelin",
    blurb:
      "GHRH analogue buying guides — verified UK suppliers, lowest price per mg, full price comparison and TrustScore rankings.",
    spokes: TESA_SPOKES as unknown as SiloSpoke[],
    getStats: () => getTesaStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "nad-plus",
    name: "NAD+",
    blurb:
      "Nicotinamide adenine dinucleotide buying guides — verified UK suppliers, lowest price per mg, full price comparison and TrustScore rankings.",
    spokes: NAD_SPOKES as unknown as SiloSpoke[],
    getStats: () => getNadStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "bacteriostatic-water",
    name: "Bacteriostatic Water",
    blurb:
      "Laboratory diluent buying guides — verified UK suppliers, lowest cost per ml, full price comparison and evidence-ranked supplier checks.",
    spokes: BAC_SPOKES as unknown as SiloSpoke[],
    getStats: () => getBacStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "ss-31",
    name: "SS-31",
    blurb:
      "Elamipretide (mitochondria-targeted tetrapeptide) buying guides — verified UK suppliers, lowest price per mg, full price comparison and TrustScore rankings.",
    spokes: SS_31_SPOKES as unknown as SiloSpoke[],
    getStats: () => getSs31Stats() as unknown as SiloStats,
  },
  {
    compoundSlug: "sermorelin",
    name: "Sermorelin",
    blurb:
      "GHRH(1-29) analogue buying guides — verified UK suppliers, lowest price per mg, full price comparison and TrustScore rankings.",
    spokes: SERMORELIN_SPOKES as unknown as SiloSpoke[],
    getStats: () => getSermorelinStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "aod-9604",
    name: "AOD-9604",
    blurb:
      "hGH fragment 176-191 buying guides — verified UK suppliers, lowest price per mg, full price comparison and TrustScore rankings.",
    spokes: AOD_SPOKES as unknown as SiloSpoke[],
    getStats: () => getAodStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "pt-141-bremelanotide",
    name: "PT-141",
    blurb:
      "Bremelanotide (PT-141) buying guides — verified UK suppliers, lowest price per mg, full price comparison, salt-form checks and TrustScore rankings.",
    spokes: PT141_SPOKES as unknown as SiloSpoke[],
    getStats: () => getPt141Stats() as unknown as SiloStats,
  },
  {
    compoundSlug: "mazdutide",
    name: "Mazdutide",
    blurb:
      "Mazdutide (IBI362) buying guides — verified UK suppliers, lowest price per mg, full price comparison, pack-size checks and TrustScore rankings.",
    spokes: MAZ_SPOKES as unknown as SiloSpoke[],
    getStats: () => getMazStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "survodutide",
    name: "Survodutide",
    blurb:
      "Survodutide (BI 456906) buying guides — verified UK suppliers, lowest price per mg, full price comparison, pack-size checks and TrustScore rankings.",
    spokes: SURV_SPOKES as unknown as SiloSpoke[],
    getStats: () => getSurvStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "hcg",
    name: "hCG",
    blurb:
      "hCG buying guides — verified UK research suppliers, lowest price per 1,000 IU, full IU price comparison, batch and CoA checks and TrustScore rankings.",
    spokes: HCG_SPOKES as unknown as SiloSpoke[],
    getStats: () => getHcgStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "cjc-1295",
    name: "CJC-1295",
    blurb:
      "CJC-1295 buying guides — verified UK suppliers, lowest price per mg, full price table, DAC vs no-DAC checks and TrustScore rankings.",
    spokes: CJC_SPOKES as unknown as SiloSpoke[],
    getStats: () => getCjcStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "oxytocin-nasal-spray",
    name: "Oxytocin Nasal Spray",
    blurb:
      "Oxytocin nasal spray buying guides — verified UK suppliers, lowest price per bottle, full price comparison, CoA and batch checks and TrustScore rankings.",
    spokes: OX_SPOKES as unknown as SiloSpoke[],
    getStats: () => getOxStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "cjc-1295-ipamorelin-blend",
    name: "CJC-1295 + Ipamorelin",
    blurb:
      "CJC-1295 + Ipamorelin blend buying guides — verified UK suppliers, lowest price per mg of total vial content, full price table, CoA and batch-ratio checks and TrustScore rankings.",
    spokes: CJC_IPA_SPOKES as unknown as SiloSpoke[],
    getStats: () => getCjcIpaStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "hmg",
    name: "HMG",
    blurb:
      "HMG (menotropin) buying guides — verified UK suppliers, lowest price per 1,000 IU, full comparison, FSH/LH identity checks and TrustScore rankings.",
    spokes: HMG_SPOKES as unknown as SiloSpoke[],
    getStats: () => getHmgStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "melanotan-ii",
    name: "Melanotan II",
    blurb:
      "Melanotan II (MT-2) buying guides — verified UK suppliers, lowest price per mg, full market comparison, supplier vetting and the UK prescription-only position.",
    spokes: MT2_SPOKES as unknown as SiloSpoke[],
    getStats: () => getMt2Stats() as unknown as SiloStats,
  },
  {
    compoundSlug: "glow",
    name: "GLOW",
    blurb:
      "GLOW three-peptide blend (GHK-Cu + BPC-157 + TB-500) buying guides — verified UK suppliers, lowest price per mg of blend mass, full comparison and TrustScore rankings.",
    spokes: GLOW_SPOKES as unknown as SiloSpoke[],
    getStats: () => getGlowStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "fragment-176-191",
    name: "Fragment 176-191",
    blurb:
      "Fragment 176-191 (HGH fragment 176-191) buying guides — verified UK suppliers, lowest price per mg, full price comparison, COA and batch-traceability checks and TrustScore rankings.",
    spokes: FRAG_SPOKES as unknown as SiloSpoke[],
    getStats: () => getFragStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "thymosin-alpha-1",
    name: "Thymosin Alpha-1",
    blurb:
      "28-amino-acid thymic peptide buying guides — verified UK suppliers, lowest price per mg, full price comparison and TrustScore rankings.",
    spokes: TA1_SPOKES as unknown as SiloSpoke[],
    getStats: () => getTa1Stats() as unknown as SiloStats,
  },
  {
    compoundSlug: "ghrp-2",
    name: "GHRP-2",
    blurb:
      "GHRP-2 (pralmorelin) buying guides — verified UK suppliers of the hexapeptide GHS-R1a research agonist, lowest price per mg, full comparison, COA checks and TrustScore rankings.",
    spokes: GHRP2_SPOKES as unknown as SiloSpoke[],
    getStats: () => getGhrp2Stats() as unknown as SiloStats,
  },
  {
    compoundSlug: "ghrp-6",
    name: "GHRP-6",
    blurb:
      "GHRP-6 (growth hormone releasing peptide-6) buying guides — verified UK suppliers of the hexapeptide ghrelin-receptor (GHS-R1a) research agonist, lowest price per mg, full comparison, COA checks and TrustScore rankings.",
    spokes: GHRP6_SPOKES as unknown as SiloSpoke[],
    getStats: () => getGhrp6Stats() as unknown as SiloStats,
  },
  {
    compoundSlug: "dsip",
    name: "DSIP",
    blurb:
      "DSIP (delta sleep-inducing peptide) buying guides — verified UK suppliers of the nonapeptide sleep-research reference, lowest price per mg, full comparison, COA checks and TrustScore rankings.",
    spokes: DSIP_SPOKES as unknown as SiloSpoke[],
    getStats: () => getDsipStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "hexarelin",
    name: "Hexarelin",
    blurb:
      "Hexarelin (examorelin) buying guides — verified UK suppliers of the synthetic hexapeptide GHS-R1a growth hormone secretagogue, lowest price per mg, full comparison, COA checks and TrustScore rankings.",
    spokes: HEX_SPOKES as unknown as SiloSpoke[],
    getStats: () => getHexStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "aicar",
    name: "AICAR",
    blurb:
      "AICAR (acadesine) buying guides — verified UK suppliers of the AMPK-activator research compound, lowest price per mg, full comparison, COA checks and TrustScore rankings.",
    spokes: AICAR_SPOKES as unknown as SiloSpoke[],
    getStats: () => getAicarStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "follistatin-344",
    name: "Follistatin-344",
    blurb:
      "Follistatin-344 (FS-344) buying guides — verified UK suppliers of the myostatin-antagonist research protein, lowest price per mg, full comparison, COA checks and TrustScore rankings.",
    spokes: FOLLI_SPOKES as unknown as SiloSpoke[],
    getStats: () => getFolliStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "klow",
    name: "KLOW",
    blurb:
      "KLOW four-peptide blend (GHK-Cu + BPC-157 + TB-500 + KPV) buying guides — verified UK suppliers, lowest price per mg of total blend mass, full comparison, ratio and COA checks and TrustScore rankings.",
    spokes: KLOW_SPOKES as unknown as SiloSpoke[],
    getStats: () => getKlowStats() as unknown as SiloStats,
  },
  {
    compoundSlug: "snap-8",
    name: "SNAP-8",
    blurb:
      "SNAP-8 (acetyl octapeptide-3) buying guides — verified UK suppliers of the single synthetic octapeptide, lowest price per mg, full comparison, COA checks and TrustScore rankings.",
    spokes: SNAP8_SPOKES as unknown as SiloSpoke[],
    getStats: () => getSnap8Stats() as unknown as SiloStats,
  },
];

/** Every spoke slug across every silo — for generateStaticParams + sitemap. */
export function allSpokeSlugs(): string[] {
  return SILOS.flatMap((s) => s.spokes.map((sp) => sp.slug));
}

export function getSiloForSpoke(slug: string): { silo: Silo; spoke: SiloSpoke } | null {
  for (const silo of SILOS) {
    const spoke = silo.spokes.find((sp) => sp.slug === slug);
    if (spoke) return { silo, spoke };
  }
  return null;
}

export type { RetaStats, TrizStats, SemaStats, SemaxStats, SelankStats, IpamorelinStats, MotsCStats, BpcStats, IgfStats, TbStats, TesaStats, NadStats, BacStats, Ss31Stats, HcgStats };
export type { SermorelinStats };
export type { AodStats };
export type { GhkStats };
export type { Pt141Stats };
export type { MazStats };
export type { SurvStats };
export type { CjcStats };
export type { OxStats };
export type { HmgStats };
export type { Mt2Stats };
export type { GlowStats };
export type { FragStats };
export type { KlowStats };
export type { Snap8Stats };
