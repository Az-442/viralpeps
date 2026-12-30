#!/usr/bin/env python3
"""Fold trustscore-autocheck-browser.json results into vendors.json `_autoChecks`.

Only updates vendors whose browser check came back live=True — a vendor that
still fails in a real browser keeps its existing record untouched.
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
VENDOR_FILE = os.path.join(ROOT, "src", "data", "vendors.json")
BROWSER_FILE = os.path.join(ROOT, "src", "data", "trustscore-autocheck-browser.json")

vendors = json.load(open(VENDOR_FILE))
results = json.load(open(BROWSER_FILE))

updated = []
for v in vendors:
    r = results.get(v.get("slug"))
    if not r or not r.get("live"):
        continue
    home = r.get("home") or {}
    sec = r.get("secondary") or {}

    def val(k, home_key="home"):
        return home.get(k) or sec.get(k) or None

    ev = {
        "coa": home.get("coa") or sec.get("coa"),
        "ruo": home.get("ruo") or sec.get("ruo"),
        "reviews": home.get("reviews") or sec.get("reviews"),
        "shipping": home.get("shipping") or sec.get("shipping"),
        "contact": home.get("contact") or sec.get("contact"),
    }
    v["_autoChecks"] = {
        "live": True,
        "coa": bool(ev["coa"]),
        "ruo": bool(ev["ruo"]),
        "reviews": bool(ev["reviews"]),
        "shipping": bool(ev["shipping"]),
        "contact": bool(ev["contact"]),
        "productPageFetched": False,
        "evidence": ev,
        "checkedAt": r.get("checkedAt") or "2026-12-29T00:00:00.000Z",
        "checkedVia": "browser",
    }
    updated.append((v["name"], sum(1 for x in ev.values() if x)))

json.dump(vendors, open(VENDOR_FILE, "w"), indent=2)
print(f"updated {len(updated)} vendor(s):")
for name, n in updated:
    print(f"  {name} — {n}/5 signals")


def score(v):
    a = v.get("_autoChecks") or {}
    s = 0
    s += 25 if a.get("coa") else 0
    s += 15 if a.get("contact") else 0
    s += 10 if a.get("reviews") else 0
    s += 10 if a.get("ruo") else 0
    s += 10 if a.get("shipping") else 0
    if v.get("embedded") is True or v.get("domainVerified") is True:
        s += 15
    return s


zero = [v["name"] for v in vendors if score(v) == 0]
print(f"vendors still at score 0: {len(zero)}")
print("  " + ", ".join(zero))
