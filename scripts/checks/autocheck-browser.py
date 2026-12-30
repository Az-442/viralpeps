#!/usr/bin/env python3
"""Browser-based re-check for vendors the plain-HTTP autocheck marks `live:false`.

WHY: many peptide suppliers sit behind Cloudflare. `fetch()` gets a 403
"Just a moment..." interstitial, so every automated TrustScore signal comes back
false and the vendor shows TrustScore 0. A real headless browser renders the
site, so the same keyword checks can run against the rendered text.

Usage:
  python3 scripts/checks/autocheck-browser.py                # all live:false vendors
  python3 scripts/checks/autocheck-browser.py --slug=X       # one vendor
"""
import json
import os
import re
import sys

from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
VENDOR_FILE = os.path.join(ROOT, "src", "data", "vendors.json")

UA = ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
      "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36")

COA = ["certificate of analys", "certificate of analysis", "coa", "analysis certificate",
       "hplc", "third-party test", "third party test", "independent lab", "batch spec",
       "purity report", "janoshik", "lab report", "test results"]

RUO = ["research use only", "research-use only", "in vitro", "in-vitro",
       "for research purposes", "research purposes", "research purpose",
       "laboratory use", "laboratory research", "research purposes only",
       "not for human", "not for human use", "laboratory and scientific",
       "for laboratory and scientific", "not for injection", "antibody research"]

REVIEW = ["trustpilot", "reviews.io", "feefo", "google reviews", "trusted shop"]

SHIPPING = ["tracked", "tracking", "royal mail", "dpd", "dhl", "ups", "next day",
            "next-day", "signed for", "delivery notification", "free shipping",
            "free delivery", "free postage", "free uk shipping", "free uk delivery",
            "free tracked", "free dispatch", "free over", "ships free"]

CONTACT = ["contact", "email", "phone", "tel:", "mailto:", "live chat", "support",
           "get in touch", "whatsapp", "telegram", "send us a message", "reach us",
           "enquire"]


def norm(s):
    return re.sub(r"\s+", " ", (s or "")).lower()


def hit(text, words):
    n = norm(text)
    for w in words:
        if w in n:
            return w
    return None


def check(page, vendor):
    site = vendor.get("website", "")
    if not site.startswith("http"):
        site = "https://" + site
    out = {"slug": vendor["slug"], "website": site, "live": False,
           "home": {"coa": None, "ruo": None, "reviews": None, "shipping": None,
                    "contact": None, "title": None},
           "secondary": {"coa": None, "ruo": None, "shipping": None, "contact": None,
                         "reviews": None, "pages": 0}}
    try:
        page.goto(site, wait_until="domcontentloaded", timeout=30000)
        page.wait_for_timeout(1500)
    except Exception as e:
        out["error"] = str(e)[:200]
        return out

    body = ""
    try:
        body = page.inner_text("body") or ""
    except Exception:
        pass
    html = ""
    try:
        html = page.content() or ""
    except Exception:
        pass
    blob = body + " " + html
    out["live"] = len(blob) > 500
    try:
        out["home"]["title"] = page.title() or None
    except Exception:
        pass
    for k, words in (("coa", COA), ("ruo", RUO), ("reviews", REVIEW),
                     ("shipping", SHIPPING), ("contact", CONTACT)):
        out["home"][k] = hit(blob, words)

    # Follow up to 4 same-site pages that look like contact/shipping/terms/faq.
    # Many stores render nav in JS, so also try common direct paths.
    base = re.sub(r"^https?://(www\.)?", "", site).split("/")[0].lower()
    origin = site.rstrip("/")
    links = []
    try:
        hrefs = page.eval_on_selector_all("a[href]", "els => els.map(e => e.href)")
    except Exception:
        hrefs = []
    for h in hrefs or []:
        if not h or "mailto:" in h:
            continue
        host = re.sub(r"^https?://(www\.)?", "", h).split("/")[0].lower()
        if host != base:
            continue
        if any(w in h.lower() for w in ("contact", "shipping", "delivery", "faq",
                                        "terms", "disclaimer", "privacy", "support",
                                        "about", "legal")):
            if h not in links:
                links.append(h)
    # Only probe direct paths when the nav gave us nothing to go on.
    if not links:
        for p in ("/contact", "/contact-us", "/contactus", "/shipping",
                  "/shipping-policy", "/delivery", "/faq", "/terms"):
            links.append(origin + p)
    out["secondary"]["pages"] = len(links[:4])
    for url in links[:4]:
        try:
            page.goto(url, wait_until="domcontentloaded", timeout=25000)
            page.wait_for_timeout(800)
            t = (page.inner_text("body") or "") + " " + (page.content() or "")
        except Exception:
            continue
        for k, words in (("coa", COA), ("ruo", RUO), ("reviews", REVIEW),
                         ("shipping", SHIPPING), ("contact", CONTACT)):
            if not out["secondary"][k]:
                out["secondary"][k] = hit(t, words)
    return out


def main():
    only = None
    for a in sys.argv[1:]:
        if a.startswith("--slug="):
            only = a.split("=", 1)[1]
    vendors = json.load(open(VENDOR_FILE))
    targets = [v for v in vendors if (v.get("_autoChecks") or {}).get("live") is False
               or not v.get("_autoChecks")]
    if only:
        targets = [v for v in vendors if v.get("slug") == only]
    print(f"checking {len(targets)} vendor(s) in a real browser")

    results = {}
    with sync_playwright() as pw:
        browser = None
        for kw in ({"channel": "chrome", "headless": True},
                   {"headless": True},
                   {"channel": "chrome", "headless": True,
                    "executable_path": "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}):
            try:
                browser = pw.chromium.launch(**kw)
                break
            except Exception:
                continue
        if browser is None:
            print("ERROR: no browser could be launched")
            sys.exit(1)
        ctx = browser.new_context(user_agent=UA, locale="en-GB", ignore_https_errors=True)
        page = ctx.new_page()
        for i, v in enumerate(targets, 1):
            r = check(page, v)
            results[v["slug"]] = r
            h = r["home"]
            s = r["secondary"]
            print(f"[{i}/{len(targets)}] {v['name']}: live={r['live']} "
                  f"COA={h['coa'] or '✗'} RUO={h['ruo'] or '✗'} "
                  f"reviews={h['reviews'] or '✗'} ship={h['shipping'] or '✗'} "
                  f"contact={h['contact'] or '✗'} "
                  f"sec[p={s['pages']} ship={s['shipping'] or '✗'} "
                  f"cont={s['contact'] or '✗'} ruo={s['ruo'] or '✗'} "
                  f"coa={s['coa'] or '✗'}]")
        ctx.close()
        browser.close()

    out_path = os.path.join(ROOT, "src", "data", "trustscore-autocheck-browser.json")
    json.dump(results, open(out_path, "w"), indent=1)
    print("wrote", out_path)


if __name__ == "__main__":
    main()
