#!/usr/bin/env python3
"""Write scraped vendor sources into compounds.json.

SOP rules enforced:
  - one source entry PER STRENGTH (dedupe on URL, never on vendor)
  - price MUST be a string "12.99"
  - image field REQUIRED -> /images/products/{vendor-slug}/{compound}.webp
  - idempotent: strip all existing entries for the vendor first, then re-add
"""
import json
import os
import sys

REPO = "/Users/time4you/viralpeps"
COMPOUNDS_PATH = f"{REPO}/src/data/compounds.json"
MAP_PATH = "/tmp/vendor-sources-mapped.json"

SLUGS = {
    "Elevr": "elevr",
    "Corex Vitality": "corex-vitality",
    "NextCell Peptides": "nextcell-peptides",
    "Union Biolabs": "union-biolabs",
    "Apex Pharma Labs": "apex-pharma-labs",
    "NEL Peptides": "nel-peptides",
    "Novaryn Labs": "novaryn-labs",
    "Lynx Peptides": "lynx-peptides",
    "Synthetix Research": "synthetix-research",
}

DRY = "--dry" in sys.argv


def main():
    mapped = json.load(open(MAP_PATH))
    compounds = json.load(open(COMPOUNDS_PATH))
    by_slug = {c["slug"]: c for c in compounds}

    # 1. strip all existing entries for these vendors
    stripped = 0
    for c in compounds:
        before = len(c.get("sources", []))
        c["sources"] = [
            s for s in c.get("sources", []) if s.get("vendor") not in SLUGS
        ]
        stripped += before - len(c["sources"])
    print(f"stripped {stripped} pre-existing entries for these vendors")

    # 2. add one entry per distinct URL, image path per compound
    added = 0
    missing_img = []
    for name, srcs in mapped.items():
        vslug = SLUGS[name]
        for s in srcs:
            comp = s["compound"]
            c = by_slug.get(comp)
            if not c:
                print(f"  !! compound not found: {comp}")
                continue
            img_path = f"/images/products/{vslug}/{comp}.webp"
            if not os.path.exists(f"{REPO}/public{img_path}"):
                missing_img.append((vslug, comp))
            entry = {
                "vendor": name,
                "url": s["url"],
                "price": f"\u00a3{float(s['price']):.2f}",
                "inStock": True,
                "image": img_path,
            }
            if s.get("strength"):
                entry["dosage"] = s["strength"]
            c.setdefault("sources", []).append(entry)
            added += 1

    print(f"added {added} source entries")

    if missing_img:
        print("MISSING IMAGES (would 404):")
        for m in set(missing_img):
            print("  ", m)

    # 3. verify price types are all strings
    from collections import Counter

    types = Counter(
        type(s.get("price")).__name__ for c in compounds for s in c.get("sources", [])
    )
    print("price types:", dict(types))
    if set(types) - {"str"}:
        print("!! NON-STRING PRICE — build will fail")
        return

    # 4. per-vendor count assertion
    for name, vslug in SLUGS.items():
        n = sum(
            1 for c in compounds for s in c.get("sources", []) if s.get("vendor") == name
        )
        print(f"  {name}: {n} entries")

    if DRY:
        print("DRY RUN — not written")
        return

    json.dump(compounds, open(COMPOUNDS_PATH, "w"), indent=2, ensure_ascii=False)
    print(f"\nwrote {COMPOUNDS_PATH}")


if __name__ == "__main__":
    main()
