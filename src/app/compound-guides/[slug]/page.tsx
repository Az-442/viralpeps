import { notFound } from "next/navigation";
import Link from "next/link";
import HeaderNav from "@/components/HeaderNav";
import Footer from "@/components/Footer";
import BreadcrumbList from "@/components/BreadcrumbList";
import PriceTable, { type PriceTableRow } from "@/components/PriceTable";
import FeaturedSlot from "@/components/FeaturedSlot";
import { SILOS, type SiloSpoke } from "@/data/silos";
import { spokes as retaSpokes, getSpoke as getRetaSpoke, type Spoke } from "@/data/retatrutide-spokes";
import {
  getRetaRows,
  getRetaStats,
  sortByPrice,
  sortByPricePerMg,
  sortByTrust,
  RETA_SPOKES,
} from "@/data/retatrutide-silo";
import { spokes as trizSpokes, getSpoke as getTrizSpoke } from "@/data/tirzepatide-spokes";
import {
  getTrizRows,
  getTrizStats,
  sortByPrice as trizSortByPrice,
  sortByPricePerMg as trizSortByPricePerMg,
  sortByTrust as trizSortByTrust,
  TIRZ_SPOKES,
} from "@/data/tirzepatide-silo";
import { spokes as semaSpokes, getSpoke as getSemaSpoke } from "@/data/semaglutide-spokes";
import {
  getSemaRows,
  getSemaStats,
  sortByPrice as semaSortByPrice,
  sortByPricePerMg as semaSortByPricePerMg,
  sortByTrust as semaSortByTrust,
  SEMA_SPOKES,
} from "@/data/semaglutide-silo";
import { spokes as semaxSpokes, getSpoke as getSemaxSpoke } from "@/data/semax-spokes";
import {
  getSemaxRows,
  getSemaxStats,
  sortByPrice as semaxSortByPrice,
  sortByPricePerMg as semaxSortByPricePerMg,
  sortByTrust as semaxSortByTrust,
  SEMAX_SPOKES,
} from "@/data/semax-silo";
import { spokes as selankSpokes, getSpoke as getSelankSpoke } from "@/data/selank-spokes";
import {
  getSelankRows,
  getSelankStats,
  sortByPrice as selankSortByPrice,
  sortByPricePerMg as selankSortByPricePerMg,
  sortByTrust as selankSortByTrust,
  SELANK_SPOKES,
} from "@/data/selank-silo";
import { spokes as ipamorelinSpokes, getSpoke as getIpamorelinSpoke } from "@/data/ipamorelin-spokes";
import {
  getIpamorelinRows,
  getIpamorelinStats,
  sortByPrice as ipamorelinSortByPrice,
  sortByPricePerMg as ipamorelinSortByPricePerMg,
  sortByTrust as ipamorelinSortByTrust,
  IPAMORELIN_SPOKES,
} from "@/data/ipamorelin-silo";
import { spokes as motsCSpokes, getSpoke as getMotsCSpoke } from "@/data/mots-c-spokes";
import {
  getMotsCRows,
  getMotsCStats,
  sortByPrice as motsCSortByPrice,
  sortByPricePerMg as motsCSortByPricePerMg,
  sortByTrust as motsCSortByTrust,
  MOTS_C_SPOKES,
} from "@/data/mots-c-silo";
import { spokes as bpcSpokes, getSpoke as getBpcSpoke } from "@/data/bpc-157-spokes";
import {
  getBpcRows,
  getBpcStats,
  sortByPrice as bpcSortByPrice,
  sortByPricePerMg as bpcSortByPricePerMg,
  sortByTrust as bpcSortByTrust,
  BPC_157_SPOKES,
} from "@/data/bpc-157-silo";
import { spokes as ghkSpokes, getSpoke as getGhkSpoke } from "@/data/ghk-cu-spokes";
import {
  getGhkRows,
  getGhkStats,
  sortByPrice as ghkSortByPrice,
  sortByPricePerMg as ghkSortByPricePerMg,
  sortByTrust as ghkSortByTrust,
  GHK_CU_SPOKES,
} from "@/data/ghk-cu-silo";
import { spokes as tbSpokes, getSpoke as getTbSpoke } from "@/data/tb-500-spokes";
import {
  getTbRows,
  getTbStats,
  sortByPrice as tbSortByPrice,
  sortByPricePerMg as tbSortByPricePerMg,
  sortByTrust as tbSortByTrust,
  TB_500_SPOKES,
} from "@/data/tb-500-silo";
import { spokes as igfSpokes, getSpoke as getIgfSpoke } from "@/data/igf-1-lr3-spokes";
import {
  getIgfRows,
  getIgfStats,
  sortByPrice as igfSortByPrice,
  sortByPricePerMg as igfSortByPricePerMg,
  sortByTrust as igfSortByTrust,
  IGF_1_LR3_SPOKES,
} from "@/data/igf-1-lr3-silo";
import { spokes as tesaSpokes, getSpoke as getTesaSpoke } from "@/data/tesamorelin-spokes";
import {
  getTesaRows,
  getTesaStats,
  sortByPrice as tesaSortByPrice,
  sortByPricePerMg as tesaSortByPricePerMg,
  sortByTrust as tesaSortByTrust,
  TESA_SPOKES,
} from "@/data/tesamorelin-silo";
import { spokes as nadSpokes, getSpoke as getNadSpoke } from "@/data/nad-plus-spokes";
import {
  getNadRows,
  getNadStats,
  sortByPrice as nadSortByPrice,
  sortByPricePerMg as nadSortByPricePerMg,
  sortByTrust as nadSortByTrust,
  NAD_SPOKES,
} from "@/data/nad-plus-silo";
import { spokes as bacSpokes, getSpoke as getBacSpoke } from "@/data/bacteriostatic-water-spokes";
import {
  getBacRows,
  getBacStats,
  sortByPrice as bacSortByPrice,
  sortByPricePerMg as bacSortByPricePerMg,
  sortByTrust as bacSortByTrust,
  BAC_SPOKES,
} from "@/data/bacteriostatic-water-silo";
import { spokes as ss31Spokes, getSpoke as getSs31Spoke } from "@/data/ss-31-spokes";
import {
  getSs31Rows,
  getSs31Stats,
  sortByPrice as ss31SortByPrice,
  sortByPricePerMg as ss31SortByPricePerMg,
  sortByTrust as ss31SortByTrust,
  SS_31_SPOKES,
} from "@/data/ss-31-silo";
import { spokes as sermorelinSpokes, getSpoke as getSermorelinSpoke } from "@/data/sermorelin-spokes";
import {
  getSermorelinRows,
  getSermorelinStats,
  sortByPrice as sermorelinSortByPrice,
  sortByPricePerMg as sermorelinSortByPricePerMg,
  sortByTrust as sermorelinSortByTrust,
  SERMORELIN_SPOKES,
} from "@/data/sermorelin-silo";
import { spokes as aodSpokes, getSpoke as getAodSpoke } from "@/data/aod-9604-spokes";
import {
  getAodRows,
  getAodStats,
  sortByPrice as aodSortByPrice,
  sortByPricePerMg as aodSortByPricePerMg,
  sortByTrust as aodSortByTrust,
  AOD_SPOKES,
} from "@/data/aod-9604-silo";
import { spokes as pt141Spokes, getSpoke as getPt141Spoke } from "@/data/pt-141-spokes";
import {
  getPt141Rows,
  getPt141Stats,
  sortByPrice as pt141SortByPrice,
  sortByPricePerMg as pt141SortByPricePerMg,
  sortByTrust as pt141SortByTrust,
  PT141_SPOKES,
} from "@/data/pt-141-silo";
import { spokes as mazSpokes, getSpoke as getMazSpoke } from "@/data/mazdutide-spokes";
import {
  getMazRows,
  getMazStats,
  sortByPrice as mazSortByPrice,
  sortByPricePerMg as mazSortByPricePerMg,
  sortByTrust as mazSortByTrust,
  MAZ_SPOKES,
} from "@/data/mazdutide-silo";
import { spokes as survSpokes, getSpoke as getSurvSpoke } from "@/data/survodutide-spokes";
import { spokes as hcgSpokes, getSpoke as getHcgSpoke } from "@/data/hcg-spokes";
import { spokes as cjcSpokes, getSpoke as getCjcSpoke } from "@/data/cjc-1295-spokes";
import { spokes as oxSpokes, getSpoke as getOxSpoke } from "@/data/oxytocin-nasal-spray-spokes";
import { spokes as cjcIpaSpokes, getSpoke as getCjcIpaSpoke } from "@/data/cjc-1295-ipamorelin-spokes";
import { spokes as hmgSpokes, getSpoke as getHmgSpoke } from "@/data/hmg-spokes";
import {
  getHmgRows,
  getHmgStats,
  sortByPrice as hmgSortByPrice,
  sortByPricePerIu as hmgSortByPricePerIu,
  sortByTrust as hmgSortByTrust,
  HMG_SPOKES,
} from "@/data/hmg-silo";
import {
  getSurvRows,
  getSurvStats,
  survSortByPrice,
  survSortByPricePerMg,
  survSortByTrust,
  SURV_SPOKES,
} from "@/data/survodutide-silo";
import {
  getHcgRows,
  getHcgStats,
  sortByPrice as hcgSortByPrice,
  sortByPricePerIu as hcgSortByPricePerIu,
  sortByTrust as hcgSortByTrust,
  HCG_SPOKES,
} from "@/data/hcg-silo";
import {
  getCjcRows,
  getCjcStats,
  sortByPrice as cjcSortByPrice,
  sortByPricePerMg as cjcSortByPricePerMg,
  sortByTrust as cjcSortByTrust,
} from "@/data/cjc-1295-silo";
import {
  getOxRows,
  getOxStats,
  sortByPrice as oxSortByPrice,
  sortByPricePerMg as oxSortByPricePerMg,
  sortByTrust as oxSortByTrust,
} from "@/data/oxytocin-nasal-spray-silo";
import {
  getCjcIpaRows,
  getCjcIpaStats,
  sortByPrice as cjcIpaSortByPrice,
  sortByPricePerMg as cjcIpaSortByPricePerMg,
  sortByTrust as cjcIpaSortByTrust,
} from "@/data/cjc-1295-ipamorelin-silo";
import {
  getMt2Rows,
  getMt2Stats,
  MT2_SPOKES,
  sortByPrice as mt2SortByPrice,
  sortByPricePerMg as mt2SortByPricePerMg,
  sortByTrust as mt2SortByTrust,
} from "@/data/melanotan-ii-silo";
import { spokes as mt2Spokes, getSpoke as getMt2Spoke } from "@/data/melanotan-ii-spokes";
import {
  getGlowRows,
  getGlowStats,
  GLOW_SPOKES,
  sortByPrice as glowSortByPrice,
  sortByPricePerMg as glowSortByPricePerMg,
  sortByTrust as glowSortByTrust,
} from "@/data/glow-silo";
import { spokes as glowSpokes, getSpoke as getGlowSpoke } from "@/data/glow-spokes";
import {
  getFragRows,
  getFragStats,
  FRAG_SPOKES,
  sortByPrice as fragSortByPrice,
  sortByPricePerMg as fragSortByPricePerMg,
  sortByTrust as fragSortByTrust,
} from "@/data/fragment-176-191-silo";
import { spokes as fragSpokes, getSpoke as getFragSpoke } from "@/data/fragment-176-191-spokes";
import {
  getTa1Rows,
  getTa1Stats,
  TA1_SPOKES,
  sortByPrice as ta1SortByPrice,
  sortByPricePerMg as ta1SortByPricePerMg,
  sortByTrust as ta1SortByTrust,
} from "@/data/thymosin-alpha-1-silo";
import { spokes as ta1Spokes, getSpoke as getTa1Spoke } from "@/data/thymosin-alpha-1-spokes";
import {
  getGhrp2Rows,
  getGhrp2Stats,
  GHRP2_SPOKES,
  sortByPrice as ghrp2SortByPrice,
  sortByPricePerMg as ghrp2SortByPricePerMg,
  sortByTrust as ghrp2SortByTrust,
} from "@/data/ghrp-2-silo";
import { spokes as ghrp2Spokes, getSpoke as getGhrp2Spoke } from "@/data/ghrp-2-spokes";
import {
  getGhrp6Rows,
  getGhrp6Stats,
  GHRP6_SPOKES,
  sortByPrice as ghrp6SortByPrice,
  sortByPricePerMg as ghrp6SortByPricePerMg,
  sortByTrust as ghrp6SortByTrust,
} from "@/data/ghrp-6-silo";
import { spokes as ghrp6Spokes, getSpoke as getGhrp6Spoke } from "@/data/ghrp-6-spokes";
import {
  getHexRows,
  getHexStats,
  HEX_SPOKES,
  sortByPrice as hexSortByPrice,
  sortByPricePerMg as hexSortByPricePerMg,
  sortByTrust as hexSortByTrust,
} from "@/data/hexarelin-silo";
import { spokes as hexSpokes, getSpoke as getHexSpoke } from "@/data/hexarelin-spokes";
import {
  getDsipRows,
  getDsipStats,
  DSIP_SPOKES,
  sortByPrice as dsipSortByPrice,
  sortByPricePerMg as dsipSortByPricePerMg,
  sortByTrust as dsipSortByTrust,
} from "@/data/dsip-silo";
import { spokes as dsipSpokes, getSpoke as getDsipSpoke } from "@/data/dsip-spokes";
import {
  getAicarRows,
  getAicarStats,
  AICAR_SPOKES,
  sortByPrice as aicarSortByPrice,
  sortByPricePerMg as aicarSortByPricePerMg,
  sortByTrust as aicarSortByTrust,
} from "@/data/aicar-silo";
import { spokes as aicarSpokes, getSpoke as getAicarSpoke } from "@/data/aicar-spokes";
import {
  getFolliRows,
  FOLLI_SPOKES,
  sortByPrice as folliSortByPrice,
  sortByPricePerMg as folliSortByPricePerMg,
  sortByTrust as folliSortByTrust,
} from "@/data/follistatin-344-silo";
import { spokes as folliSpokes, getSpoke as getFolliSpoke } from "@/data/follistatin-344-spokes";
import {
  getKlowRows,
  getKlowStats,
  KLOW_SPOKES,
  sortByPrice as klowSortByPrice,
  sortByPricePerMg as klowSortByPricePerMg,
  sortByTrust as klowSortByTrust,
} from "@/data/klow-silo";
import { spokes as klowSpokes, getSpoke as getKlowSpoke } from "@/data/klow-spokes";
import {
  getSnap8Rows,
  getSnap8Stats,
  SNAP8_SPOKES,
  sortByPrice as snap8SortByPrice,
  sortByPricePerMg as snap8SortByPricePerMg,
  sortByTrust as snap8SortByTrust,
} from "@/data/snap-8-silo";
import { spokes as snap8Spokes, getSpoke as getSnap8Spoke } from "@/data/snap-8-spokes";

export const dynamic = "force-static";
export const dynamicParams = true;
export const revalidate = 86400;

type CompoundKey = "retatrutide" | "tirzepatide" | "semaglutide" | "semax" | "selank" | "ipamorelin" | "mots-c" | "bpc-157" | "ghk-cu" | "tb-500" | "igf-1-lr3" | "tesamorelin" | "nad-plus" | "bacteriostatic-water" | "ss-31" | "sermorelin" | "aod-9604" | "pt-141-bremelanotide" | "mazdutide" | "survodutide" | "hcg" | "cjc-1295" | "oxytocin-nasal-spray" | "cjc-1295-ipamorelin-blend" | "hmg" | "melanotan-ii" | "glow" | "fragment-176-191" | "thymosin-alpha-1" | "ghrp-2" | "ghrp-6" | "hexarelin" | "dsip" | "aicar" | "follistatin-344" | "klow" | "snap-8";

const COMPOUND_NAMES: Record<CompoundKey, string> = {
  retatrutide: "Retatrutide",
  tirzepatide: "Tirzepatide",
  semaglutide: "Semaglutide",
  semax: "Semax",
  selank: "Selank",
  ipamorelin: "Ipamorelin",
  "mots-c": "MOTS-c",
  "bpc-157": "BPC-157",
  "ghk-cu": "GHK-Cu",
  "tb-500": "TB-500",
  "igf-1-lr3": "IGF-1 LR3",
  tesamorelin: "Tesamorelin",
  "nad-plus": "NAD+",
  "bacteriostatic-water": "Bacteriostatic Water",
  "ss-31": "SS-31",
  sermorelin: "Sermorelin",
  "aod-9604": "AOD-9604",
  "pt-141-bremelanotide": "PT-141",
  mazdutide: "Mazdutide",
  survodutide: "Survodutide",
  hcg: "hCG",
  "cjc-1295": "CJC-1295",
  "oxytocin-nasal-spray": "Oxytocin Nasal Spray",
  "cjc-1295-ipamorelin-blend": "CJC-1295 + Ipamorelin",
  hmg: "HMG",
  "melanotan-ii": "Melanotan II",
  "ghrp-2": "GHRP-2",
  "ghrp-6": "GHRP-6",
  hexarelin: "Hexarelin",
  dsip: "DSIP",
  aicar: "AICAR",
  "follistatin-344": "Follistatin-344",
  glow: "GLOW",
  "fragment-176-191": "Fragment 176-191",
  "thymosin-alpha-1": "Thymosin Alpha-1",
  klow: "KLOW",
  "snap-8": "SNAP-8",
};

/** Resolve which compound a spoke slug belongs to. */
function resolveSpoke(slug: string) {
  const reta = getRetaSpoke(slug);
  if (reta) return { spoke: reta, compound: "retatrutide" as const };
  const triz = getTrizSpoke(slug);
  if (triz) return { spoke: triz, compound: "tirzepatide" as const };
  const sema = getSemaSpoke(slug);
  if (sema) return { spoke: sema, compound: "semaglutide" as const };
  const semax = getSemaxSpoke(slug);
  if (semax) return { spoke: semax, compound: "semax" as const };
  const selank = getSelankSpoke(slug);
  if (selank) return { spoke: selank, compound: "selank" as const };
  const ipamorelin = getIpamorelinSpoke(slug);
  if (ipamorelin) return { spoke: ipamorelin, compound: "ipamorelin" as const };
  const motsC = getMotsCSpoke(slug);
  if (motsC) return { spoke: motsC, compound: "mots-c" as const };
  const bpc = getBpcSpoke(slug);
  if (bpc) return { spoke: bpc, compound: "bpc-157" as const };
  const ghk = getGhkSpoke(slug);
  if (ghk) return { spoke: ghk, compound: "ghk-cu" as const };
  const tb = getTbSpoke(slug);
  if (tb) return { spoke: tb, compound: "tb-500" as const };
  const igf = getIgfSpoke(slug);
  if (igf) return { spoke: igf, compound: "igf-1-lr3" as const };
  const tesa = getTesaSpoke(slug);
  if (tesa) return { spoke: tesa, compound: "tesamorelin" as const };
  const nad = getNadSpoke(slug);
  if (nad) return { spoke: nad, compound: "nad-plus" as const };
  const bac = getBacSpoke(slug);
  if (bac) return { spoke: bac, compound: "bacteriostatic-water" as const };
  const ss31 = getSs31Spoke(slug);
  if (ss31) return { spoke: ss31, compound: "ss-31" as const };
  const sermorelin = getSermorelinSpoke(slug);
  if (sermorelin) return { spoke: sermorelin, compound: "sermorelin" as const };
  const aod = getAodSpoke(slug);
  if (aod) return { spoke: aod, compound: "aod-9604" as const };
  const pt141 = getPt141Spoke(slug);
  if (pt141) return { spoke: pt141, compound: "pt-141-bremelanotide" as const };
  const maz = getMazSpoke(slug);
  if (maz) return { spoke: maz, compound: "mazdutide" as const };
  const surv = getSurvSpoke(slug);
  if (surv) return { spoke: surv, compound: "survodutide" as const };
  const hcg = getHcgSpoke(slug);
  if (hcg) return { spoke: hcg, compound: "hcg" as const };
  const cjc = getCjcSpoke(slug);
  if (cjc) return { spoke: cjc, compound: "cjc-1295" as const };
  const ox = getOxSpoke(slug);
  if (ox) return { spoke: ox, compound: "oxytocin-nasal-spray" as const };
  const cjcIpa = getCjcIpaSpoke(slug);
  if (cjcIpa) return { spoke: cjcIpa, compound: "cjc-1295-ipamorelin-blend" as const };
  const hmg = getHmgSpoke(slug);
  if (hmg) return { spoke: hmg, compound: "hmg" as const };
  const mt2 = getMt2Spoke(slug);
  if (mt2) return { spoke: mt2, compound: "melanotan-ii" as const };
  const glow = getGlowSpoke(slug);
  if (glow) return { spoke: glow, compound: "glow" as const };
  const frag = getFragSpoke(slug);
  if (frag) return { spoke: frag, compound: "fragment-176-191" as const };
  const ta1 = getTa1Spoke(slug);
  if (ta1) return { spoke: ta1, compound: "thymosin-alpha-1" as const };
  const ghrp2 = getGhrp2Spoke(slug);
  if (ghrp2) return { spoke: ghrp2, compound: "ghrp-2" as const };
  const ghrp6 = getGhrp6Spoke(slug);
  if (ghrp6) return { spoke: ghrp6, compound: "ghrp-6" as const };
  const hex = getHexSpoke(slug);
  if (hex) return { spoke: hex, compound: "hexarelin" as const };
  const dsip = getDsipSpoke(slug);
  if (dsip) return { spoke: dsip, compound: "dsip" as const };
  const aicar = getAicarSpoke(slug);
  if (aicar) return { spoke: aicar, compound: "aicar" as const };
  const folli = getFolliSpoke(slug);
  if (folli) return { spoke: folli, compound: "follistatin-344" as const };
  const klow = getKlowSpoke(slug);
  if (klow) return { spoke: klow, compound: "klow" as const };
  const snap8 = getSnap8Spoke(slug);
  if (snap8) return { spoke: snap8, compound: "snap-8" as const };
  return null;
}

export async function generateStaticParams() {
  return [
    ...retaSpokes.map((s) => ({ slug: s.slug })),
    ...trizSpokes.map((s) => ({ slug: s.slug })),
    ...semaSpokes.map((s) => ({ slug: s.slug })),
    ...semaxSpokes.map((s) => ({ slug: s.slug })),
    ...selankSpokes.map((s) => ({ slug: s.slug })),
    ...ipamorelinSpokes.map((s) => ({ slug: s.slug })),
    ...motsCSpokes.map((s) => ({ slug: s.slug })),
    ...bpcSpokes.map((s) => ({ slug: s.slug })),
    ...ghkSpokes.map((s) => ({ slug: s.slug })),
    ...tbSpokes.map((s) => ({ slug: s.slug })),
    ...igfSpokes.map((s) => ({ slug: s.slug })),
    ...tesaSpokes.map((s) => ({ slug: s.slug })),
    ...nadSpokes.map((s) => ({ slug: s.slug })),
    ...bacSpokes.map((s) => ({ slug: s.slug })),
    ...ss31Spokes.map((s) => ({ slug: s.slug })),
    ...sermorelinSpokes.map((s) => ({ slug: s.slug })),
    ...aodSpokes.map((s) => ({ slug: s.slug })),
    ...pt141Spokes.map((s) => ({ slug: s.slug })),
    ...mazSpokes.map((s) => ({ slug: s.slug })),
    ...survSpokes.map((s) => ({ slug: s.slug })),
    ...hcgSpokes.map((s) => ({ slug: s.slug })),
    ...cjcSpokes.map((s) => ({ slug: s.slug })),
    ...oxSpokes.map((s) => ({ slug: s.slug })),
    ...cjcIpaSpokes.map((s) => ({ slug: s.slug })),
    ...hmgSpokes.map((s) => ({ slug: s.slug })),
    ...mt2Spokes.map((s) => ({ slug: s.slug })),
    ...glowSpokes.map((s) => ({ slug: s.slug })),
    ...fragSpokes.map((s) => ({ slug: s.slug })),
    ...ta1Spokes.map((s) => ({ slug: s.slug })),
    ...ghrp2Spokes.map((s) => ({ slug: s.slug })),
    ...ghrp6Spokes.map((s) => ({ slug: s.slug })),
    ...hexSpokes.map((s) => ({ slug: s.slug })),
    ...dsipSpokes.map((s) => ({ slug: s.slug })),
    ...aicarSpokes.map((s) => ({ slug: s.slug })),
    ...folliSpokes.map((s) => ({ slug: s.slug })),
    ...klowSpokes.map((s) => ({ slug: s.slug })),
    ...snap8Spokes.map((s) => ({ slug: s.slug })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = resolveSpoke(slug);
  if (!found) return {};
  const { spoke } = found;
  return {
    title: spoke.title,
    description: spoke.description,
    alternates: {
      canonical: `https://www.viralpeps.co.uk/compound-guides/${slug}`,
    },
    openGraph: {
      title: spoke.title,
      description: spoke.description,
      type: "article",
    },
  };
}

/** Convert inline markdown links [text](url) to <a> tags; bare text otherwise. */
function renderBody(text: string) {
  const parts = text.split(/(\[.*?\]\(.*?\))/);
  return parts.map((part, i) => {
    const match = part.match(/^\[(.*?)\]\((.*?)\)$/);
    if (match) {
      return (
        <a
          key={i}
          href={match[2]}
          className="text-blue-600 hover:text-blue-800 font-semibold underline underline-offset-2"
        >
          {match[1]}
        </a>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function BodyText({ text }: { text: string }) {
  return (
    <>
      {text.split("\n\n").map((p, i) => (
        <p key={i} className="text-slate-600 leading-relaxed text-[15px] mb-4 last:mb-0">
          {renderBody(p)}
        </p>
      ))}
    </>
  );
}

/**
 * Rows + badge key for a given spoke's table mode, resolved for the compound.
 * Retatrutide and Tirzepatide expose the same row shape, so the table component
 * is shared; only the row source and sorters differ.
 */
function tableData(compound: CompoundKey, spoke: Spoke) {
  if (compound === "retatrutide") {
    const all = getRetaRows();
    let sorted = sortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg") {
      sorted = sortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = sortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "semaglutide") {
    const all = getSemaRows();
    let sorted = semaSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg") {
      sorted = semaSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = semaSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "semax") {
    const all = getSemaxRows();
    let sorted = semaxSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg") {
      sorted = semaxSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = semaxSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "selank") {
    const all = getSelankRows();
    let sorted = selankSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg") {
      sorted = selankSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = selankSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "ipamorelin") {
    const all = getIpamorelinRows();
    let sorted = ipamorelinSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg") {
      sorted = ipamorelinSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = ipamorelinSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "mots-c") {
    const all = getMotsCRows();
    let sorted = motsCSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg") {
      sorted = motsCSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = motsCSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "bpc-157") {
    const all = getBpcRows();
    let sorted = bpcSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg") {
      sorted = bpcSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = bpcSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "ghk-cu") {
    const all = getGhkRows();
    let sorted = ghkSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg") {
      sorted = ghkSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = ghkSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "tb-500") {
    const all = getTbRows();
    let sorted = tbSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg") {
      sorted = tbSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = tbSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "igf-1-lr3") {
    const all = getIgfRows();
    let sorted = igfSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg") {
      sorted = igfSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = igfSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "tesamorelin") {
    const all = getTesaRows();
    let sorted = tesaSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg") {
      sorted = tesaSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = tesaSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "nad-plus") {
    const all = getNadRows();
    let sorted = nadSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg") {
      sorted = nadSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = nadSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "bacteriostatic-water") {
    const all = getBacRows();
    let sorted = bacSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg") {
      // For a diluent the "perMg" mode ranks on cost per millilitre.
      sorted = bacSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = bacSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "ss-31") {
    const all = getSs31Rows();
    let sorted = ss31SortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg") {
      sorted = ss31SortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = ss31SortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "sermorelin") {
    const all = getSermorelinRows();
    let sorted = sermorelinSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg") {
      sorted = sermorelinSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = sermorelinSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "aod-9604") {
    const all = getAodRows();
    let sorted = aodSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg") {
      sorted = aodSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = aodSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "pt-141-bremelanotide") {
    const all = getPt141Rows();
    let sorted = pt141SortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = pt141SortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = pt141SortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "mazdutide") {
    const all = getMazRows();
    let sorted = mazSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = mazSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = mazSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "survodutide") {
    const all = getSurvRows();
    let sorted = survSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = survSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = survSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "hcg") {
    // hCG is dosed in IU, so the "perMg" mode maps to the per-1,000-IU ranking.
    const all = getHcgRows();
    let sorted = hcgSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = hcgSortByPricePerIu(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = hcgSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "cjc-1295") {
    const all = getCjcRows();
    let sorted = cjcSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = cjcSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = cjcSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "oxytocin-nasal-spray") {
    const all = getOxRows();
    let sorted = oxSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = oxSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = oxSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "cjc-1295-ipamorelin-blend") {
    const all = getCjcIpaRows();
    let sorted = cjcIpaSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = cjcIpaSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = cjcIpaSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "hmg") {
    // HMG is dosed in IU, so the "perMg" mode maps to the per-1,000-IU ranking.
    const all = getHmgRows();
    let sorted = hmgSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = hmgSortByPricePerIu(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = hmgSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "melanotan-ii") {
    const all = getMt2Rows();
    let sorted = mt2SortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = mt2SortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = mt2SortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "glow") {
    const all = getGlowRows();
    let sorted = glowSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = glowSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = glowSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "fragment-176-191") {
    const all = getFragRows();
    let sorted = fragSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = fragSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = fragSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "thymosin-alpha-1") {
    const all = getTa1Rows();
    let sorted = ta1SortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = ta1SortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = ta1SortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "ghrp-2") {
    const all = getGhrp2Rows();
    let sorted = ghrp2SortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = ghrp2SortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = ghrp2SortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "ghrp-6") {
    const all = getGhrp6Rows();
    let sorted = ghrp6SortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = ghrp6SortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = ghrp6SortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "dsip") {
    const all = getDsipRows();
    let sorted = dsipSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = dsipSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = dsipSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "aicar") {
    const all = getAicarRows();
    let sorted = aicarSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = aicarSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = aicarSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "follistatin-344") {
    const all = getFolliRows();
    let sorted = folliSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = folliSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = folliSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "klow") {
    const all = getKlowRows();
    let sorted = klowSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = klowSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = klowSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "snap-8") {
    const all = getSnap8Rows();
    let sorted = snap8SortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = snap8SortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = snap8SortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  if (compound === "hexarelin") {
    const all = getHexRows();
    let sorted = hexSortByPrice(all);
    let bestKey: string | null = sorted[0]?.key ?? null;
    if (spoke.tableMode === "perMg" || spoke.tableMode === "full") {
      sorted = hexSortByPricePerMg(all);
      bestKey = sorted[0]?.key ?? null;
    } else if (spoke.tableMode === "trust") {
      sorted = hexSortByTrust(all);
      bestKey = null;
    }
    const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
    return { rows, bestKey };
  }
  const all = getTrizRows();
  let sorted = trizSortByPrice(all);
  let bestKey: string | null = sorted[0]?.key ?? null;
  if (spoke.tableMode === "perMg") {
    sorted = trizSortByPricePerMg(all);
    bestKey = sorted[0]?.key ?? null;
  } else if (spoke.tableMode === "trust") {
    sorted = trizSortByTrust(all);
    bestKey = null;
  }
  const rows = spoke.rowLimit > 0 ? sorted.slice(0, spoke.rowLimit) : sorted;
  return { rows, bestKey };
}

export default async function CompoundGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = resolveSpoke(slug);
  if (!found) notFound();
  const { spoke, compound } = found;

  const isReta = compound === "retatrutide";
  const stats =
    compound === "retatrutide"
      ? getRetaStats()
      : compound === "semaglutide"
        ? getSemaStats()
        : compound === "semax"
          ? getSemaxStats()
          : compound === "selank"
            ? getSelankStats()
            : compound === "ipamorelin"
              ? getIpamorelinStats()
              : compound === "mots-c"
                ? getMotsCStats()
                : compound === "bpc-157"
                  ? getBpcStats()
                  : compound === "ghk-cu"
                    ? getGhkStats()
                    : compound === "tb-500"
                      ? getTbStats()
                      : compound === "igf-1-lr3"
                        ? getIgfStats()
                        : compound === "tesamorelin"
                          ? getTesaStats()
                          : compound === "nad-plus"
                            ? getNadStats()
                            : compound === "bacteriostatic-water"
                              ? getBacStats()
                              : compound === "ss-31"
                                ? getSs31Stats()
                                : compound === "sermorelin"
                                  ? getSermorelinStats()
                                  : compound === "aod-9604"
                                    ? getAodStats()
                                    : compound === "pt-141-bremelanotide"
                                      ? getPt141Stats()
                                    : compound === "mazdutide"
                                      ? getMazStats()
                                    : compound === "survodutide"
                                      ? getSurvStats()
                                    : compound === "hcg"
                                      ? getHcgStats()
                                    : compound === "cjc-1295"
                                      ? getCjcStats()
                                    : compound === "oxytocin-nasal-spray"
                                      ? getOxStats()
                                    : compound === "cjc-1295-ipamorelin-blend"
                                      ? getCjcIpaStats()
                                    : compound === "hmg"
                                      ? getHmgStats()
                                    : compound === "melanotan-ii"
                                      ? getMt2Stats()
                                    : compound === "glow"
                                      ? getGlowStats()
                                    : compound === "fragment-176-191"
                                      ? getFragStats()
                                    : compound === "thymosin-alpha-1"
                                      ? getTa1Stats()
                                    : compound === "ghrp-2"
                                      ? getGhrp2Stats()
                                    : compound === "ghrp-6"
                                      ? getGhrp6Stats()
                                    : compound === "hexarelin"
                                      ? getHexStats()
                                    : compound === "dsip"
                                      ? getDsipStats()
                                    : compound === "aicar"
                                      ? getAicarStats()
                                    : compound === "klow"
                                      ? getKlowStats()
                                    : compound === "snap-8"
                                      ? getSnap8Stats()
                                    : getTrizStats();
  const { rows, bestKey } = tableData(compound, spoke);

  // Featured slot (silo hero, top-right). Pinned to the paid placement vendor
  // where one exists for this compound; otherwise highest TrustScore, tie-break cheapest.
  //
  // IMPORTANT: the table is sliced to `spoke.rowLimit`, so the sponsored vendor can
  // fall outside `rows`. Always resolve against the FULL row set for this compound.
  const featuredSlotData = (() => {
    const allRows: typeof rows = (() => {
      switch (compound) {
        case "retatrutide": return getRetaRows();
        case "tirzepatide": return getTrizRows();
        case "semaglutide": return getSemaRows();
        case "semax": return getSemaxRows();
        case "selank": return getSelankRows();
        case "ipamorelin": return getIpamorelinRows();
        case "mots-c": return getMotsCRows();
        case "bpc-157": return getBpcRows();
        case "ghk-cu": return getGhkRows();
        case "tb-500": return getTbRows();
        case "igf-1-lr3": return getIgfRows();
        case "tesamorelin": return getTesaRows();
        case "nad-plus": return getNadRows();
        case "bacteriostatic-water": return getBacRows();
        case "ss-31": return getSs31Rows();
        case "sermorelin": return getSermorelinRows();
        case "aod-9604": return getAodRows();
        case "pt-141-bremelanotide": return getPt141Rows();
        case "mazdutide": return getMazRows();
        case "survodutide": return getSurvRows();
        case "hcg": return getHcgRows();
        case "cjc-1295": return getCjcRows();
        case "oxytocin-nasal-spray": return getOxRows();
        case "cjc-1295-ipamorelin-blend": return getCjcIpaRows();
        case "hmg": return getHmgRows();
        case "melanotan-ii": return getMt2Rows();
        case "glow": return getGlowRows();
        case "fragment-176-191": return getFragRows();
        case "thymosin-alpha-1": return getTa1Rows();
        case "ghrp-2": return getGhrp2Rows();
        case "ghrp-6": return getGhrp6Rows();
        case "hexarelin": return getHexRows();
        case "dsip": return getDsipRows();
        case "aicar": return getAicarRows();
        case "klow": return getKlowRows();
        case "snap-8": return getSnap8Rows();
        default: return rows;
      }
    })();
    if (!allRows.length) return null;

    const SPONSORED_VENDORS: Record<string, string> = {
      retatrutide: "united-peptides",
      tirzepatide: "united-peptides",
      semaglutide: "united-peptides",
    };
    const pinnedSlug = SPONSORED_VENDORS[compound];
    const pinned = pinnedSlug
      ? [...allRows]
          .filter((r) => r.vendorSlug === pinnedSlug)
          .sort((a, b) => a.price - b.price)[0]
      : undefined;
    const best =
      pinned ||
      [...allRows].sort(
        (a, b) => (b.trustScore ?? 0) - (a.trustScore ?? 0) || a.price - b.price
      )[0];
    if (!best) return null;
    return {
      vendorName: best.vendor,
      vendorSlug: best.vendorSlug,
      compoundName: COMPOUND_NAMES[compound] || compound,
      pack: best.pack,
      price: best.price,
      perMg: ((best as any).perMg ?? (best as any).perIu ?? null) as any,
      trustScore: best.trustScore,
      rating: null,
      inStock: best.inStock,
      verified: best.verified,
      goUrl: `/go/${best.vendorSlug}/${compound}`,
      imageUrl: null,
      vendorSlugFallback: best.vendorSlug,
      compoundSlugFallback: compound,
    };
  })();

  const compoundName = COMPOUND_NAMES[compound];
  const spokeManifest =
    compound === "retatrutide"
      ? RETA_SPOKES
      : compound === "semaglutide"
        ? SEMA_SPOKES
        : compound === "semax"
          ? SEMAX_SPOKES
          : compound === "selank"
            ? SELANK_SPOKES
            : compound === "ipamorelin"
              ? IPAMORELIN_SPOKES
              : compound === "mots-c"
                ? MOTS_C_SPOKES
                : compound === "bpc-157"
                  ? BPC_157_SPOKES
                  : compound === "ghk-cu"
                    ? GHK_CU_SPOKES
                    : compound === "tb-500"
                      ? TB_500_SPOKES
                      : compound === "igf-1-lr3"
                        ? IGF_1_LR3_SPOKES
                        : compound === "tesamorelin"
                          ? TESA_SPOKES
                          : compound === "nad-plus"
                            ? NAD_SPOKES
                            : compound === "bacteriostatic-water"
                              ? BAC_SPOKES
                              : compound === "ss-31"
                                ? SS_31_SPOKES
                                : compound === "sermorelin"
                                  ? SERMORELIN_SPOKES
                                  : compound === "aod-9604"
                                    ? AOD_SPOKES
                                    : compound === "pt-141-bremelanotide"
                                      ? PT141_SPOKES
                                    : compound === "mazdutide"
                                      ? MAZ_SPOKES
                                    : compound === "survodutide"
                                      ? SURV_SPOKES
                                    : compound === "hcg"
                                      ? HCG_SPOKES
                                    : compound === "hmg"
                                      ? HMG_SPOKES
                                    : compound === "melanotan-ii"
                                      ? MT2_SPOKES
                                    : compound === "glow"
                                      ? GLOW_SPOKES
                                    : compound === "fragment-176-191"
                                      ? FRAG_SPOKES
                                    : compound === "thymosin-alpha-1"
                                      ? TA1_SPOKES
                                    : compound === "ghrp-2"
                                      ? GHRP2_SPOKES
                                    : compound === "hexarelin"
                                      ? HEX_SPOKES
                                    : compound === "dsip"
                                      ? DSIP_SPOKES
                                    : compound === "aicar"
                                      ? AICAR_SPOKES
                                    : compound === "follistatin-344"
                                      ? FOLLI_SPOKES
                                    : compound === "klow"
                                      ? KLOW_SPOKES
                                    : compound === "snap-8"
                                      ? SNAP8_SPOKES
                                    : TIRZ_SPOKES;
  const siblings: SiloSpoke[] = spokeManifest.filter((s) => s.slug !== slug) as unknown as SiloSpoke[];

  // FAQPage schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: spoke.faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `https://www.viralpeps.co.uk/compound-guides/${slug}#article`,
        headline: spoke.h1,
        description: spoke.description,
        author: { "@type": "Organization", name: "ViralPeps" },
        publisher: { "@type": "Organization", name: "ViralPeps" },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `https://www.viralpeps.co.uk/compound-guides/${slug}`,
        },
        inLanguage: "en-GB",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.viralpeps.co.uk/" },
          {
            "@type": "ListItem",
            position: 2,
            name: compoundName,
            item: `https://www.viralpeps.co.uk/compounds/${compound}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: spoke.h1,
            item: `https://www.viralpeps.co.uk/compound-guides/${slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <HeaderNav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <BreadcrumbList
        items={[
          { label: "Home", href: "/" },
          { label: compoundName, href: `/compounds/${compound}` },
          { label: spoke.h1 },
        ]}
      />

      {/* ── HERO ── */}
      <section className="bg-gradient-to-br from-[#0b1a2e] via-[#162d50] to-[#0f1f38] text-white">
        <div className="max-w-[76rem] mx-auto px-4 py-10 md:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_348px] gap-7 lg:gap-8 items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Link
                  href={`/compounds/${compound}`}
                  className="text-[10px] font-bold text-blue-200 bg-white/10 border border-white/20 px-2.5 py-1 rounded-full uppercase tracking-widest hover:bg-white/20 transition-colors"
                >
                  ← {compoundName} Hub
                </Link>
                <span className="text-[10px] font-bold text-emerald-300 bg-emerald-900/40 px-2.5 py-1 rounded-full uppercase tracking-widest">
                  Buying Guide
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3 max-w-[640px]">{spoke.h1}</h1>
              <p className="text-blue-200 text-sm md:text-base max-w-3xl leading-relaxed">
                Independent comparison across {stats.suppliers} verified UK suppliers · {stats.products} tracked
                listings · prices refreshed weekly
              </p>
            </div>

            {featuredSlotData && (
              <div className="lg:mt-1">
                <FeaturedSlot data={featuredSlotData} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Disclaimer strip */}
      <div className="bg-amber-50 border-b border-amber-100">
        <div className="max-w-[76rem] mx-auto px-4 py-2.5 text-center">
          <p className="text-[11px] text-amber-800/80 leading-relaxed">
            For educational and research reference only. Not medical advice. {compoundName} is not for human
            consumption — all peptides referenced are for in-vitro research use only.
          </p>
        </div>
      </div>

      {/* ── MAIN ── */}
      <main className="max-w-[76rem] mx-auto px-4 py-10">
        {/* Intro */}
        <div className="max-w-3xl mb-10">
          {spoke.intro.map((p, i) => (
            <p key={i} className="text-slate-600 leading-relaxed text-[15px] mb-4 last:mb-0">
              {renderBody(p)}
            </p>
          ))}
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {[
            { label: "Suppliers", value: String(stats.suppliers) },
            { label: "Lowest price", value: `£${stats.minPrice.toFixed(2)}` },
            {
              // IU-dosed compounds (hCG) publish bestPerIu instead of bestPerMg.
              label: (stats as any).bestPerIu != null ? "Best per 1k IU" : "Best per mg",
              value: (() => {
                const rate = (stats as any).bestPerIu ?? (stats as any)["bestPerMg"];
                return rate != null ? `£${Number(rate).toFixed(2)}` : "—";
              })(),
            },
            { label: "Pack sizes", value: String(stats.packs) },
          ].map((s) => (
            <div key={s.label} className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
              <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                {s.label}
              </div>
              <div className="text-xl font-extrabold text-slate-900 mt-0.5">{s.value}</div>
            </div>
          ))}
        </div>

        {/* ── LIVE PRICE TABLE (shared component) ── */}
        <div id="price-table" className="mb-12">
          <PriceTable
            rows={
              // hCG rows carry perIuLabel (IU-dosed) instead of perMgLabel —
              // map it onto the shared shape so the rate column renders.
              (rows as any[]).map((r) => ({
                ...r,
                perMgLabel: r.perMgLabel ?? r.perIuLabel ?? "—",
              })) as unknown as PriceTableRow[]
            }
            heading={spoke.tableHeading}
            compoundSlug={compound}
            bestKey={bestKey}
            supplierCount={stats.suppliers}
            showTrust={spoke.tableMode === "trust"}
          />
        </div>

        {/* ── SECTIONS ── */}
        <div className="max-w-3xl">
          {spoke.sections.map((section) => (
            <section key={section.title} className="mb-10">
              <h2 className="text-xl font-bold text-slate-900 mb-4">{section.title}</h2>
              <BodyText text={section.body} />
              {section.list && (
                <ul className="mt-4 space-y-2.5">
                  {section.list.map((item, i) => (
                    <li key={i} className="flex gap-2.5 text-[15px] text-slate-600 leading-relaxed">
                      <span className="text-emerald-500 font-bold flex-none mt-0.5">✓</span>
                      <span>{renderBody(item)}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className="overflow-x-auto mt-5">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        {section.table.header.map((h, i) => (
                          <th
                            key={i}
                            className="text-left px-4 py-2.5 font-semibold text-slate-700 text-[13px]"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, ri) => (
                        <tr key={ri} className="border-b border-slate-100">
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className={`px-4 py-2.5 text-slate-600 ${ci === 0 ? "font-medium text-slate-800 whitespace-nowrap" : ""}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* ── CTA ── */}
        <div className="my-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl px-6 py-8 text-center">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
            Compare all {stats.suppliers} {compoundName.toLowerCase()} suppliers
          </h2>
          <p className="text-blue-100 text-sm mb-5">
            Live pricing, pack sizes and per-mg cost on the {compoundName} hub page.
          </p>
          <Link
            href={`/compounds/${compound}`}
            className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-6 py-3 rounded-full hover:bg-blue-50 transition-colors text-sm"
          >
            {compoundName} price comparison →
          </Link>
        </div>

        {/* ── RELATED GUIDES ── */}
        <div className="mb-12">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Related {compoundName} Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {siblings.map((s) => (
              <Link
                key={s.slug}
                href={`/compound-guides/${s.slug}`}
                className="block bg-white border border-slate-200 rounded-xl p-4 hover:border-indigo-200 hover:shadow-sm transition-all"
              >
                <div className="text-[11px] font-extrabold text-slate-300 mb-1.5">{s.num}</div>
                <div className="text-[14px] font-bold text-slate-900 leading-snug mb-1">{s.title}</div>
                <div className="text-[12.5px] text-slate-500 leading-snug">{s.desc}</div>
              </Link>
            ))}
          </div>
        </div>

        {/* ── FAQ ── */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-xl font-bold text-slate-900 mb-5">
            {spoke.h1} — Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {spoke.faq.map((f) => (
              <details
                key={f.question}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden open:shadow-sm transition-shadow"
              >
                <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none">
                  <span className="text-sm font-semibold text-slate-900 pr-4">{f.question}</span>
                  <svg
                    className="w-4 h-4 text-slate-400 flex-shrink-0 transition-transform group-open:rotate-180"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <div className="px-5 pb-4 border-t border-slate-100">
                  <p className="text-sm text-slate-600 leading-relaxed mt-3">{f.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* ── SOURCES ── */}
        <div className="max-w-3xl">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Sources</h2>
          <ul className="space-y-2">
            {spoke.sources.map((s) => (
              <li key={s.url} className="text-[13.5px] text-slate-500 leading-relaxed">
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener"
                  className="text-blue-600 hover:text-blue-800 underline underline-offset-2"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-[12px] text-slate-400 mt-5 leading-relaxed">
            Prices are collected from supplier listing pages and refreshed weekly. ViralPeps does not sell
            peptides. All compounds referenced are for in-vitro research use only and are not for human
            consumption.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
