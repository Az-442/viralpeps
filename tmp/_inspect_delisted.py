import json
ROOT = "/Users/time4you/viralpeps"
d = json.load(open(f"{ROOT}/src/data/compounds.json"))
print("compounds:", len(d), "sources:", sum(len(c.get("sources", [])) for c in d))
v = sorted(set(s.get("vendor") for c in d for s in c.get("sources", [])))
for x in ("Peptides UK 4U","Bluewell Peptides","Proforma Peptides","Dr P Research","Reta Research","Tide Labs","Apex Pharma","Apex Pharma Labs","Ascend Peptides UK","Stratford Peptides","Polygon Peptides","Omnichems","AllMyPeptides","Union Biolabs","MyPep Biotech","Midshire Labs","JGPep+"):
    print(x, "remaining:", sum(1 for c in d for s in c.get("sources", []) if s.get("vendor") == x))
