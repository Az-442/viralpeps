import json, collections

d = json.load(open('tmp/scrape_results.json'))
print(type(d), len(d))
if isinstance(d, dict):
    keys = list(d.keys())[:3]
    print('KEYS', keys)
    sample = d[keys[0]]
    print('SAMPLE', json.dumps(sample)[:800])
    items = list(d.values())
else:
    print('SAMPLE', json.dumps(d[0])[:800])
    items = d

# categorize statuses
c = collections.Counter()
for it in items:
    if isinstance(it, dict):
        c[it.get('status') or it.get('error') or 'ok'] += 1
print('COUNTS', c.most_common(20))
