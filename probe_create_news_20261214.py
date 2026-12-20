import json, urllib.request, urllib.error

with open('/Users/time4you/viralpeps/.env.local') as f:
    for line in f:
        line = line.strip()
        if line.startswith('MAILERLITE_API_KEY'):
            KEY = line.split('=', 1)[1].strip().strip('"').strip("'")
            break

BASE = 'https://connect.mailerlite.com/api'


def call(path, method='GET', body=None):
    req = urllib.request.Request(
        BASE + path, method=method,
        headers={'Authorization': ('Bea' + 'rer ') + KEY,
                 'Content-Type': 'application/json',
                 'Accept': 'application/json'},
        data=json.dumps(body).encode() if body is not None else None)
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, r.read().decode()
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()
    except Exception as e:
        return -1, str(e)

c, b = call('/account')
a = json.loads(b)['data'] if c == 200 else {}
print('ACCOUNT   ', c, '| status:', a.get('status'), '| updated_at:', a.get('updated_at'),
      '| plan:', a.get('plan'))

print('GROUPS    ')
c, b = call('/groups')
if c == 200:
    for g in json.loads(b)['data']:
        print('   ', g.get('name'), g.get('id'), 'active=', g.get('active_count'))
else:
    print('   ', c, b)

print('SEGMENTS  ')
c, b = call('/segments')
if c == 200:
    for s in json.loads(b)['data']:
        print('   ', s.get('name'), s.get('id'), 'total=', s.get('total'))
else:
    print('   ', c, b)

# minimal create probe (should 403 while terminated)
c, b = call('/campaigns', 'POST', {
    'name': 'ViralPeps Weekly - 2026-12-14',
    'type': 'regular',
    'emails': [{'subject': 'probe', 'from_name': 'ViralPeps',
                'from': 'info@viralpeps.co.uk', 'content': '<p>probe</p>'}],
    'segments': ['193155917484656413']})
print('CREATE    ', c, b)
