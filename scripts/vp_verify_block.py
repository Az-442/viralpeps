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

s, d = api('/account')
print('ACCOUNT_STATUS', s, '| account_status =', d['data'].get('status'))
print('account_id', d['data'].get('id'), '| name', d['data'].get('name'))
print('sender', d['data'].get('sender_name'), d['data'].get('sender_email'))
print('updated_at', d['data'].get('updated_at'))

# retry create with minimal payload to confirm the block is account-level
s2, d2 = api('/campaigns', 'POST', {
    'name': 'ACCOUNT-CHECK (ignore)',
    'type': 'regular',
    'emails': [{'subject': 'check', 'from_name': 'ViralPeps',
                'from': 'info@viralpeps.co.uk', 'content': '<p>check</p>'}],
    'segments': ['193155917484656413'],
})
print('MINIMAL_CREATE_STATUS', s2)
print('MINIMAL_CREATE_BODY', json.dumps(d2) if isinstance(d2, (dict, list)) else d2)

# subscriber health of the target segment
s3, d3 = api('/subscribers?filter[status]=active&limit=100')
if s3 == 200:
    print('ACTIVE_SUBSCRIBERS', len(d3.get('data', [])))
