import json

res = json.load(open('tmp/scrape_results.json'))
comp = json.load(open('src/data/compounds.json'))

out = []
for r in res:
    e = r.get('err') or ''
    if '404' not in e and '410' not in e and 'Page not found' not in e and 'Not Found' not in e:
        continue
    ci = r.get('ci'); si = r.get('si')
    c = comp[ci]
    srcs = c.get('sources', [])
    if si >= len(srcs):
        continue
    s = srcs[si]
    out.append({
        'ci': ci,
        'si': si,
        'compound': c.get('name'),
        'compound_slug': c.get('slug'),
        'vendor': s.get('vendor') or s.get('vendorName') or s.get('name'),
        'url': s.get('url'),
        'err': e,
        'source_count': len(srcs),
    })

print('total', len(out))
for r in out:
    print(json.dumps(r))
json.dump(out, open('tmp/_delisted_20261221.json', 'w'), indent=1)
