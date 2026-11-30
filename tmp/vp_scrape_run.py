import json, re, sys, time, random, concurrent.futures as cf
import urllib.request, gzip, io

JSONP = re.compile(r'<script[^>]+type=["\']application/ld\+json["\'][^>]*>(.*?)</script>', re.S|re.I)
META = re.compile(r'<meta[^>]+(?:property|name)=["\'](?:product:price:amount|og:price:amount)["\'][^>]+content=["\']([\d.,]+)["\']', re.I)
META2 = re.compile(r'<meta[^>]+content=["\']([\d.,]+)["\'][^>]+(?:property|name)=["\'](?:product:price:amount|og:price:amount)["\']', re.I)
PRICE_TXT = re.compile(r'(?:&pound;|£|\bGBP\s?)\s?([\d,]+(?:\.\d{1,2})?)')
OUTSTOCK = re.compile(r'(out[ -]?of[ -]?stock|sold[ -]?out|currently unavailable|no longer available)', re.I)

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"

def fetch(url):
    req = urllib.request.Request(url, headers={
        "User-Agent": UA,
        "Accept": "text/html,application/xhtml+xml",
        "Accept-Language": "en-GB,en;q=0.9",
        "Accept-Encoding": "gzip",
    })
    with urllib.request.urlopen(req, timeout=25) as r:
        data = r.read()
        if r.headers.get("Content-Encoding") == "gzip":
            data = gzip.decompress(data)
        return data.decode("utf-8", "ignore")

def num(s):
    if not s: return None
    s = s.replace(",", "").strip()
    try: return float(s)
    except: return None

def parse(html):
    prices = []
    for m in JSONP.finditer(html):
        try:
            j = json.loads(m.group(1).strip())
        except Exception:
            continue
        stack = [j]
        while stack:
            o = stack.pop()
            if isinstance(o, dict):
                if o.get("@type") in ("Product", "AggregateOffer", "Offer"):
                    for k in ("price", "lowPrice", "highPrice"):
                        v = num(o.get(k))
                        if v and 0.5 < v < 5000: prices.append(v)
                stack.extend(o.values())
            elif isinstance(o, list):
                stack.extend(o)
    if not prices:
        for rx in (META, META2):
            for m in rx.finditer(html):
                v = num(m.group(1))
                if v and 0.5 < v < 5000: prices.append(v)
    allp = [num(m.group(1)) for m in PRICE_TXT.finditer(html)]
    allp = [p for p in allp if p and 0.5 < p < 5000]
    price = None
    if prices:
        price = prices[0]
    elif allp:
        price = allp[0]
    oos = bool(OUTSTOCK.search(html))
    return price, (not oos)

def work(item):
    i, (ci, si, url) = item
    try:
        html = fetch(url)
        p, instock = parse(html)
        return (ci, si, p, instock, None)
    except Exception as e:
        return (ci, si, None, None, f"{type(e).__name__}: {str(e)[:60]}")

def main():
    d = json.load(open('src/data/compounds.json'))
    tasks = []
    for ci, c in enumerate(d):
        for si, s in enumerate(c.get('sources') or []):
            u = s.get('url')
            if u and u.startswith('http'):
                tasks.append((ci, si, u))
    print("tasks:", len(tasks))
    # shuffle for politeness across hosts
    random.shuffle(tasks)
    res = []
    with cf.ThreadPoolExecutor(max_workers=16) as ex:
        for n, r in enumerate(ex.map(work, list(enumerate(tasks))), 1):
            res.append(r)
            if n % 200 == 0: print("done", n, flush=True)
    json.dump([{"ci": r[0], "si": r[1], "price": r[2], "inStock": r[3], "err": r[4]} for r in res],
              open('tmp/scrape_results.json','w'))
    ok = sum(1 for r in res if r[2] is not None)
    print("scraped ok:", ok, "failed:", len(res)-ok)

main()
