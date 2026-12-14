import json, subprocess

d = json.load(open('src/data/compounds.json'))
print("JSON VALID, compounds:", len(d))

out = subprocess.run(['git', 'diff', '--numstat', 'src/data/compounds.json'],
                     capture_output=True, text=True).stdout.strip()
print("numstat:", out)

diff = subprocess.run(['git', 'diff', '-U0', 'src/data/compounds.json'],
                      capture_output=True, text=True).stdout
plus = [l for l in diff.splitlines() if l.startswith('+') and '"price"' in l]
minus = [l for l in diff.splitlines() if l.startswith('-') and '"price"' in l]
print("price lines changed: -%d / +%d" % (len(minus), len(plus)))
for l in plus[:5]:
    print("  +", l.strip()[:90])
