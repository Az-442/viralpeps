#!/usr/bin/env python3
"""Map scraped product titles to ViralPeps compound slugs and write source entries.

Rules from the SOP:
  - ONE source entry PER STRENGTH (a vendor selling 10/20/40mg gets 3 entries)
  - price MUST be a string
  - image field is REQUIRED
  - dedupe on URL, never on vendor name
"""
import json
import re
import sys

CAT = json.load(open("/tmp/new-vendor-catalogues.json"))
COMPOUNDS = json.load(open("/Users/time4you/viralpeps/src/data/compounds.json"))
BY_SLUG = {c["slug"]: c for c in COMPOUNDS}

# vendor slug -> display name (must match the vendors.json name EXACTLY)
NAMES = {
    "elevr": "Elevr",
    "corex-vitality": "Corex Vitality",
    "nextcell-peptides": "NextCell Peptides",
    "union-biolabs": "Union Biolabs",
    "apex-pharma-labs": "Apex Pharma Labs",
    "nel-peptides": "NEL Peptides",
    "novaryn-labs": "Novaryn Labs",
    "lynx-peptides": "Lynx Peptides",
    "synthetix-research": "Synthetix Research",
}

# Compound keyword -> canonical compound slug
KEYWORDS = [
    (r"retatrutide|reta[ -]?(?:pen|vial|\d)|glp-?3\b", "retatrutide"),
    (r"tirzepatide|tirz|glp-?2\b", "tirzepatide"),
    (r"semaglutide|sema\b|glp-?1\b", "semaglutide"),
    (r"cagrilintide", "cagrilintide"),
    (r"survodutide", "survodutide"),
    (r"mazdutide", "mazdutide"),
    (r"eloralintide", "eloralintide"),
    (r"\bbpc[ -]?157|\bbpc\b", "bpc-157"),
    (r"tb[ -]?500|thymosin beta", "tb-500"),
    (r"ghk[ -]?cu", "ghk-cu"),
    (r"\bglow\b", "glow"),
    (r"\bklow\b", "klow"),
    (r"mots[ -]?c", "mots-c"),
    (r"ss[ -]?31|elamipretide", "ss-31"),
    (r"5[ -]?amino[ -]?1mq", "5-amino-1mq"),
    (r"slu[ -]?pp[ -]?332", "slu-pp-332"),
    (r"\bnad\+?\b|nicotinamide adenine", "nad-plus"),
    (r"glutathione", "glutathione"),
    (r"semax", "semax"),
    (r"selank", "selank"),
    (r"tesamorelin", "tesamorelin"),
    (r"ipamorelin", "ipamorelin"),
    (r"cjc[ -]?1295", "cjc-1295"),
    (r"sermorelin", "sermorelin"),
    (r"melanotan[ -]?(?:ii|2)|\bmt[ -]?2\b", "melanotan-ii"),
    (r"melanotan[ -]?(?:i|1)\b|\bmt[ -]?1\b", "melanotan-i"),
    (r"\bpt[ -]?141|bremelanotide", "pt-141"),
    (r"kisspeptin", "kisspeptin"),
    (r"\bkpv\b", "kpv"),
    (r"\bll[ -]?37", "ll-37"),
    (r"thymosin alpha|tα1", "thymosin-alpha-1"),
    (r"thymalin", "thymalin"),
    (r"epithalon|epitalon", "epithalon"),
    (r"\bdsip\b", "dsip"),
    (r"aod[ -]?9604|fragment 176", "aod-9604"),
    (r"igf[ -]?1[ -]?lr3|igf[ -]?lr3", "igf-1-lr3"),
    (r"igf[ -]?1[ -]?des", "igf-1-des"),
    (r"peg[ -]?mgf", "peg-mgf"),
    (r"follistatin", "follistatin-344"),
    (r"hexarelin", "hexarelin"),
    (r"ghrp[ -]?2", "ghrp-2"),
    (r"ghrp[ -]?6", "ghrp-6"),
    (r"gonadorelin", "gonadorelin"),
    (r"\bhcg\b", "hcg"),
    (r"\bhmg\b", "hmg"),
    (r"melatonin", "melatonin-10mg"),
    (r"oxytocin", "oxytocin"),
    (r"\bvi?p\b|vasoactive intestinal", "vip"),
    (r"snap[ -]?8", "snap-8"),
    (r"bacteriostatic|bac[ -]?water", "bacteriostatic-water"),
    (r"acetic acid", "acetic-acid-10ml"),
    (r"pbs\b", "pbs-10ml"),
    (r"l[ -]?carnitine", "l-carnitine"),
    (r"methylene blue", "methylene-blue"),
    (r"ahk[ -]?cu", "ahk-cu"),
    (r"pnc[ -]?27", "pnc-27"),
    (r"humanin", "humanin"),
    (r"klotho", "klotho"),
    (r"dihexa", "dihexa"),
    (r"\bp21\b", "p21"),
    (r"cerebrolysin", "cerebrolysin"),
    (r"matrixyl", "matrixyl-3000"),
    (r"pal[ -]?ghk", "pal-ghk"),
    (r"ara[ -]?290", "ara-290"),
    (r"\bmgf\b", "mgf"),
    (r"mod[ -]?grf|grf[ -]?1[ -]?29", "modified-grf-1-29-2mg"),
    (r"adipotide", "adipotide"),
    (r"bronchogen", "bronchogen"),
    (r"cartalax", "cartalax"),
    (r"epitalon", "epitalon"),
    (r"foxo4", "foxo4-dr1"),
    (r"\bfgl\b", "fgl"),
    (r"testagen", "testagen"),
    (r"vesugen", "vesugen"),
    (r"vilon", "vilon"),
    (r"pinealon", "pinealon"),
    (r"pancragen", "pancragen"),
    (r"ovagen", "ovagen"),
    (r"crystagen", "cortagen-research-peptide"),
    (r"\bdermorphin", "dermorphin"),
    (r"orexin", "orexin-b"),
    (r"\bdiazepam", None),
    (r"glp[ -]?3[^0-9]|\bglp3\b|r[ -]series", "retatrutide"),
    (r"glp[ -]?2[^0-9]|\bglp2\b|t[ -]series", "tirzepatide"),
    (r"bpc[ -]?\d+mg[ -]?tb[ -]?\d+mg|bpc.*tb", "bpc-157-tb-500"),
    (r"cjc.*ipa|ipa.*cjc", "cjc-1295-ipamorelin"),
    (r"tesamorelin.*ipamorelin", "tesamorelin-ipamorelin"),
    (r"semax.*selank|selank.*semax", "selank-semax-blend"),
]

# Products that are NOT peptides — accessories, apparel, supplements
SKIP = re.compile(
    r"hoodie|t-?shirt|merch|case|ice pack|needle|syringe|swab|alcohol wipe|"
    r"capsule|caps\b|tablet|coenzyme|milk thistle|\bnac\b|vitamin|mineral|"
    r"bundle|stack|mixing solution|bacteriostatic water|bac water|"
    r"storage|container|bottle|\bkit\b|sale|gift|shipping|poster|sticker",
    re.I,
)

STRENGTH = re.compile(r"(\d+(?:\.\d+)?)\s*(mg|mcg|iu|ml)", re.I)


def canonical(title):
    t = title.lower()
    for pat, slug in KEYWORDS:
        if re.search(pat, t, re.I):
            if slug is None:
                return None
            return slug
    return None


def strength_of(title):
    m = STRENGTH.search(title)
    if not m:
        return None
    return f"{m.group(1)}{m.group(2).lower()}"


def main():
    out = {}  # vendor name -> list of source dicts
    unmatched = []
    skipped = []

    for vslug, rows in CAT.items():
        name = NAMES[vslug]
        srcs = []
        for r in rows:
            title = (r.get("title") or "").strip()
            price = r.get("price")
            url = r.get("url")
            if not title or not url:
                continue
            if price in (None, "", "0", "0.00"):
                unmatched.append((vslug, title, "no price"))
                continue
            try:
                p = f"{float(price):.2f}"
            except ValueError:
                unmatched.append((vslug, title, f"bad price {price}"))
                continue
            if SKIP.search(title):
                skipped.append((vslug, title))
                continue
            slug = canonical(title)
            if not slug or slug not in BY_SLUG:
                unmatched.append((vslug, title, "no compound match"))
                continue
            srcs.append(
                {
                    "vendor": name,
                    "compound": slug,
                    "title": title,
                    "url": url,
                    "price": p,
                    "strength": strength_of(title),
                    "image_url": r.get("image_url"),
                }
            )
        out[name] = srcs
        print(f"{vslug:22} {len(srcs):3} matched / {len(rows):3} scraped")

    json.dump(out, open("/tmp/vendor-sources-mapped.json", "w"), indent=2)

    print("\n--- UNMATCHED (logged, not added) ---")
    seen = set()
    for v, t, why in unmatched:
        k = (v, t[:50])
        if k in seen:
            continue
        seen.add(k)
        print(f"  {v}: {t[:60]}  [{why}]")

    print(f"\nskipped non-peptide: {len(skipped)}")
    print("\nTOTALS:")
    for k, v in out.items():
        print(f"  {k}: {len(v)}")


if __name__ == "__main__":
    main()
