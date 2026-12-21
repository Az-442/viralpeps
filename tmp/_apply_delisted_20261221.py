import json, copy, datetime, os

COMP = 'src/data/compounds.json'
comp = json.load(open(COMP))

# --- VERIFIED DELISTED (browser/curl confirmed) ---
# 1. Brit Peptides: entire domain is a Namecheap parked page -> all 39 sources dead
# 2. UK Peptides: site restructured; these 3 products do not exist on the new catalogue
#    (all other UKP 404s are stale URL patterns only -> NOT deleted)
UKP_DEAD = {
    'hgh-97',                 # product-hgh-97.html 404, not in catalogue
    'nad-1000-nasal-spray',   # product-nad-1000-nasal-spray.html 404, not in catalogue
    'mazdutide',              # product-mazdutide.html 404, not in catalogue
}

removed = []
new_compounds = []
dropped_compounds = []

for c in comp:
    slug = c.get('slug')
    keep = []
    for s in c.get('sources', []):
        vendor = str(s.get('vendor', ''))
        url = str(s.get('url', ''))
        killed = False
        if 'Brit Peptides' in vendor:
            killed = True
        elif vendor == 'UK Peptides' and slug in UKP_DEAD:
            # only drop the dead product URL, not the whole UKP set on that compound
            if any(k in url for k in ('hgh-97', 'nad-1000-nasal-spray', 'mazdutide')):
                killed = True
        if killed:
            removed.append({
                'compound': c.get('name'),
                'slug': slug,
                'vendor': vendor,
                'url': url,
            })
        else:
            keep.append(s)

    if keep:
        c2 = copy.deepcopy(c)
        c2['sources'] = keep
        new_compounds.append(c2)
    else:
        dropped_compounds.append({'compound': c.get('name'), 'slug': slug, 'sources': len(c.get('sources', []))})

print('removed sources:', len(removed))
print('compounds dropped entirely:', len(dropped_compounds))
print('compounds remaining:', len(new_compounds), 'was', len(comp))

if not removed:
    print('NOTHING TO REMOVE')
    raise SystemExit(0)

# backup
os.makedirs('tmp', exist_ok=True)
stamp = datetime.datetime.now().strftime('%Y%m%d_%H%M%S')
os.makedirs('scripts', exist_ok=True)
json.dump(removed, open(f'scripts/removed_delisted_{stamp}.json', 'w'), indent=1)
json.dump(comp, open(f'tmp/compounds.backup.{stamp}.pre_delist.json', 'w'))

json.dump(new_compounds, open(COMP, 'w'), indent=2, ensure_ascii=False)
print('written')
print('samples:')
for r in removed[:6]:
    print(' ', r['vendor'], '|', r['compound'], '|', r['url'])
