import json, ssl, time, urllib.request, urllib.error

ROOT = "/Users/time4you/viralpeps"
UA = ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36")
CTX = ssl.create_default_context(); CTX.check_hostname = False; CTX.verify_mode = ssl.CERT_NONE

out = json.load(open(f"{ROOT}/tmp/_recheck.json"))
retry = [o for o in out if o["status"] == 429]

def probe(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=20, context=CTX) as r:
            return r.status
    except urllib.error.HTTPError as e:
        return e.code
    except Exception:
        return None

for o in retry:
    time.sleep(2)
    o["status"] = probe(o["url"])
    print(o["status"], "|", o["vendor"], "|", o["compound"], "|", o["url"])

json.dump(out, open(f"{ROOT}/tmp/_recheck.json", "w"), indent=1)
