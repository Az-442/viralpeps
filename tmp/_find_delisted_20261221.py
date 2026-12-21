import json

res = json.load(open('tmp/scrape_results.json'))
comp = json.load(open('src/data/compounds.json'))

# figure out structure
print('compound type', type(comp))
if isinstance(comp, list):
    print('len', len(comp))
    print('keys', list(comp[0].keys()))
    print('sample', json.dumps(comp[0])[:400])
else:
    print('keys', list(comp.keys())[:5])

# collect delisted candidates
cands = []
for r in res:
    e = r.get('err') or ''
    if '404' in e or '410' in e or 'Page not found' in e or 'Not Found' in e:
        cands.append(r)
print('DELIST CANDS', len(cands))

# print first 25 with compound/vendor/url
for r in cands[:25]:
    print(json.dumps(r)[:300])
