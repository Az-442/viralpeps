import json, urllib.request, urllib.error

with open('/Users/time4you/viralpeps/.env.local') as f:
    for line in f:
        line = line.strip()
        if line.startswith('MAILERLITE_API_KEY'):
            KEY = line.split('=', 1)[1].strip().strip('"').strip("'")
            break

def api(path, method='GET', body=None):
    req = urllib.request.Request(
        'https://connect.mailerlite.com/api' + path, method=method,
        headers={'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json', 'Accept': 'application/json'},
        data=json.dumps(body).encode() if body else None)
    try:
        with urllib.request.urlopen(req) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()

for p in ['/account', '/subscribers?limit=3', '/groups?limit=10', '/campaigns?limit=5', '/fields']:
    s, d = api(p)
    print('===', p, s)
    print(json.dumps(d)[:900] if isinstance(d, (dict, list)) else d)
    print()
