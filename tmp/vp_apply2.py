import json, re
d = json.load(open('src/data/compounds.json'))
r = json.load(open('tmp/scrape_results.json'))
def oldp(s):
    if not s: return None
    m = re.search(r'[\d,]+(?:\.\d{1,2})?', s.replace(',', ''))
    return float(m.group(0)) if m else None
changes=[]
for x in r:
    if x['price'] is None: continue
    src = d[x['ci']]['sources'][x['si']]
    o = oldp(src.get('price'))
    if o is None: continue
    n = x['price']
    if abs(o-n) < 0.01: continue
    # reject implausible: >60% jump either way, or price below 2 / above 2000
    pct = abs(n-o)/max(o,1)
    if pct > 0.60: continue
    if n < 2 or n > 1200: continue
    src['price'] = f"£{n:.2f}"
    if isinstance(x.get('inStock'), bool): src['inStock']=x['inStock']
    changes.append((pct,o,n,src['vendor'],d[x['ci']]['name']))
json.dump(d, open('src/data/compounds.json','w'), ensure_ascii=False, indent=2)
json.dump([{"pct":c[0],"old":c[1],"new":c[2],"vendor":c[3],"compound":c[4]} for c in changes], open('tmp/changes.json','w'))
print("applied:", len(changes))
for c in sorted(changes, reverse=True)[:8]:
    print(f"  {c[3]} / {c[4]}: £{c[1]:.2f} -> £{c[2]:.2f} ({c[0]*100:.0f}%)")
