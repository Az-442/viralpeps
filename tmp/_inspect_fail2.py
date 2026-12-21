import json, collections

res = json.load(open('tmp/scrape_results.json'))
errs = [r for r in res if r.get('err')]
print('total errs', len(errs))

c = collections.Counter()
for r in errs:
    e = r['err']
    # normalize
    for key in ['404', 'Page not found', 'not found', 'Not Found', '410', '410 Gone', '503', 'timeout', 'Timeout', 'Connection', 'SSL', '429', '308', '301', '500', '502']:
        if key in e:
            c[key] += 1
            break
    else:
        c[e[:60]] += 1
for k, v in c.most_common(30):
    print(v, '|', k)
