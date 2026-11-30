import json

d = json.load(open('src/data/compounds.json'))
r = {(x['ci'], x['si']): x for x in json.load(open('tmp/scrape_results.json'))}
good = json.load(open('tmp/keep.json'))

for pct, o, n, v, c, ci, si in good:
    src = d[ci]['sources'][si]
    src['price'] = f"£{n:.2f}"
    st = r[(ci, si)].get('inStock')
    if isinstance(st, bool):
        src['inStock'] = st

json.dump(d, open('src/data/compounds.json', 'w'), ensure_ascii=False, indent=2)
print("written", len(good))
