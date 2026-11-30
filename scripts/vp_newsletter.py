import json, os, urllib.request

env = {}
with open('/Users/time4you/viralpeps/.env.local') as f:
    for line in f:
        line = line.strip()
        if line.startswith('MAILERLITE_API_KEY'):
            env['key'] = line.split('=', 1)[1].strip().strip('"').strip("'")
            break

KEY = env['key']
print("key_len", len(KEY))

def api(path, method='GET', body=None):
    req = urllib.request.Request(
        'https://connect.mailerlite.com/api' + path,
        method=method,
        headers={
            'Authorization': 'Bearer ' + KEY,
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
        data=json.dumps(body).encode() if body else None,
    )
    try:
        with urllib.request.urlopen(req) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()

s, d = api('/segments?limit=50')
print("segments_status", s)
if s == 200:
    for seg in d.get('data', []):
        print(seg.get('id'), '|', seg.get('name'), '|', seg.get('total'))
    print('meta', d.get('meta'))
else:
    print(d)
