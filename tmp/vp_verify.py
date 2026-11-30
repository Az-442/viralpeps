import json

new = json.load(open('src/data/compounds.json'))
old = json.load(open('tmp/compounds.backup.20261130-1005.json'))

diff = 0
for a, b in zip(old, new):
    for sa, sb in zip(a.get('sources') or [], b.get('sources') or []):
        if sa.get('price') != sb.get('price'):
            diff += 1
print("JSON OK, compounds:", len(new), "price fields differing from backup:", diff)
