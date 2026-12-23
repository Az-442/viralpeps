import json

P = "src/data/compounds.json"
NAME = "AuraVia Research"
d = json.load(open(P))

new = []
for c in d:
    ss = [s for s in c.get("sources", []) if s.get("vendor") == NAME]
    if len(ss) <= 1:
        continue
    # keep the cheapest as the parent's own row, move the rest to variants
    ss_sorted = sorted(ss, key=lambda s: float(str(s.get("price", "0")).replace("\u00a3", "").replace(",", "") or 0))
    keep = ss_sorted[0]
    moved = ss_sorted[1:]
    c["sources"] = [s for s in c["sources"] if s.get("vendor") != NAME] + [keep]

    for s in moved:
        slug_tail = s["url"].rstrip("/").split("/")[-1]
        vid = f"auravia-{slug_tail}-{c['slug']}" if not slug_tail.startswith("auravia") else slug_tail
        vid = f"auravia-{slug_tail}"
        rec = {
            "id": vid,
            "name": f"{c['name']} \u2014 {slug_tail.replace('-', ' ')}".replace("  ", " "),
            "slug": vid,
            "compareSlug": c["slug"],
            "category": c.get("category", ""),
            "description": f"{c['name']} supplied by {NAME}.",
            "aliases": [],
            "cas": "",
            "molarMass": "",
            "sequence": "",
            "purity": "",
            "form": "",
            "halfLife": "",
            "researchAreas": [],
            "commonDosages": [],
            "longDescription": "",
            "mechanism": "",
            "faq": [],
            "sources": [s],
        }
        new.append(rec)

d.extend(new)
json.dump(d, open(P, "w"), indent=2, ensure_ascii=False)
print("added", len(new))
for r in new:
    print(r["slug"], "->", r.get("compareSlug"), r["sources"][0]["price"])
