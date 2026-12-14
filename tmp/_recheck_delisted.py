import json, ssl, urllib.request, urllib.error, re
from concurrent.futures import ThreadPoolExecutor

ROOT = "/Users/time4you/viralpeps"
UA = ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36")
CTX = ssl.create_default_context(); CTX.check_hostname = False; CTX.verify_mode = ssl.CERT_NONE

hard = json.load(open(f"{ROOT}/tmp/_hard_delisted.json"))
# skip PeptidesUK4U and Bluewell already browser-confirmed. Still re-check all for consistency.
def probe(b):
    url = b["url"]
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=15, context=CTX) as r:
            body = r.read(20000).decode("utf-8", "replace")
            return r.status, body
    except urllib.error.HTTPError as e:
        return e.code, ""
    except Exception:
        return None, ""

with ThreadPoolExecutor(16) as ex:
    res = list(ex.map(probe, hard))

out = []
for b, (st, body) in zip(hard, res):
    low = body.lower()
    soft = False
    if st == 200:
        if ("out of stock" in low or "sold out" in low) and "add to cart" not in low:
            soft = "OOS"
        if "page not found" in low or "does not exist" in low or "nothing was found" in low:
            soft = "NOTFOUND_BODY"
    out.append({**b, "status": st, "soft": soft})

json.dump(out, open(f"{ROOT}/tmp/_recheck.json", "w"), indent=1)
from collections import Counter
print(Counter((o["status"], o["soft"]) for o in out))
print("\n--- status 200 (survived) ---")
for o in out:
    if o["status"] == 200:
        print(f"{o['soft']} | {o['vendor']} | {o['compound']} | {o['url']}")
