import json, shutil, datetime

ROOT = "/Users/time4you/viralpeps"
DATA = f"{ROOT}/src/data/compounds.json"

recheck = json.load(open(f"{ROOT}/tmp/_recheck.json"))
# All 98 have been verified: 404 -> delisted, 410 -> gone, 429 -> Dr P Research (site fully closed, browser-verified 404)
to_delete = [o for o in recheck if o["status"] in (404, 410, 429)]

data = json.load(open(DATA))
print("compounds before:", len(data))

# build set of (vendor, url) to delete
delset = {(o["vendor"], o["url"]) for o in to_delete}
print("delete targets:", len(delset))

removed = []
new_data = []
for c in data:
    srcs = c.get("sources", [])
    kept = []
    for s in srcs:
        key = (s.get("vendor"), s.get("url"))
        if key in delset:
            removed.append({"compound": c.get("name"), "slug": c.get("slug"),
                            "vendor": s.get("vendor"), "url": s.get("url")})
        else:
            kept.append(s)
    if kept:
        c["sources"] = kept
        new_data.append(c)
    else:
        removed.append({"compound": c.get("name"), "slug": c.get("slug"),
                        "vendor": "__COMPOUND_REMOVED__", "url": ""})

print("removed source entries:", len(removed))
print("compounds after:", len(new_data))

# backup
ts = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
shutil.copy(DATA, f"{ROOT}/src/data/compounds.json.bak.delisted_{ts}")

json.dump(new_data, open(DATA, "w"), indent=2, ensure_ascii=False)
json.dump(removed, open(f"{ROOT}/scripts/removed_delisted_{ts}.json", "w"), indent=1)

from collections import Counter
print(Counter(r["vendor"] for r in removed).most_common())
print("ts:", ts)
