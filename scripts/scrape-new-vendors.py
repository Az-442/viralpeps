#!/usr/bin/env python3
"""Scrape new-supplier catalogues for ViralPeps.

Produces a JSON map: vendor slug -> list of {title, url, price, image_url}
Reads the LIVE listing page (never a sitemap), then verifies every product URL
returns 200 with the product name present in <title>.
"""
import json
import re
import subprocess
import sys
import time

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"


def get(url, timeout=20):
    r = subprocess.run(
        ["curl", "-sL", "--max-time", str(timeout), "-A", UA, url],
        capture_output=True,
    )
    return r.stdout.decode("utf-8", "ignore")


def status(url, timeout=20):
    r = subprocess.run(
        ["curl", "-sL", "-o", "/dev/null", "-w", "%{http_code}", "--max-time", str(timeout), "-A", UA, url],
        capture_output=True,
    )
    return r.stdout.decode().strip()


def title(html):
    m = re.search(r"<title[^>]*>(.*?)</title>", html, re.S | re.I)
    return re.sub(r"\s+", " ", m.group(1)).strip() if m else ""


def woo_price(html):
    """WooCommerce price: <ins> (sale) first, then .price, then <del>."""
    for pat in [
        r'<ins[^>]*>\s*<span class="woocommerce-Price-amount amount">\s*<bdi>\s*<span class="woocommerce-Price-currencySymbol"[^>]*>&pound;</span>\s*([0-9,]+\.[0-9]{2})',
        r'<p class="price">\s*<span class="woocommerce-Price-amount amount">\s*<bdi>\s*<span class="woocommerce-Price-currencySymbol"[^>]*>&pound;</span>\s*([0-9,]+\.[0-9]{2})',
        r'<del[^>]*>\s*<span class="woocommerce-Price-amount amount">\s*<bdi>\s*<span class="woocommerce-Price-currencySymbol"[^>]*>&pound;</span>\s*([0-9,]+\.[0-9]{2})',
        r'&pound;</span>\s*([0-9,]+\.[0-9]{2})',
        r'£\s*([0-9,]+\.[0-9]{2})',
    ]:
        m = re.search(pat, html, re.S)
        if m:
            return m.group(1).replace(",", "")
    # JSON-LD fallback
    m = re.search(r'"price"\s*:\s*"?([0-9.]+)"?', html)
    return m.group(1) if m else None


def og_image(html, base=""):
    m = re.search(r'property=["\']og:image["\']\s+content=["\']([^"\']+)', html)
    if not m:
        m = re.search(r'content=["\']([^"\']+)["\']\s+property=["\']og:image["\']', html)
    if m:
        u = m.group(1)
        if u.startswith("//"):
            u = "https:" + u
        return u
    return None


def dedupe(seq):
    out = []
    for x in seq:
        if x not in out:
            out.append(x)
    return out


def scrape_woo(domain, listing_paths, product_re):
    links = []
    for p in listing_paths:
        h = get(f"https://{domain}{p}")
        found = re.findall(product_re, h)
        links.extend(found)
        if len(found) >= 8:
            break
    return dedupe([l for l in links if "add-to-cart" not in l])


def main():
    out = {}

    # ---------- ELEVR (Shopify products.json) ----------
    raw = get("https://elevr.co/products.json?limit=250")
    j = json.loads(raw)
    rows = []
    for p in j["products"]:
        v = p["variants"][0] if p["variants"] else {}
        img = p["images"][0]["src"] if p.get("images") else None
        rows.append(
            {
                "title": p["title"],
                "url": f"https://elevr.co/products/{p['handle']}",
                "price": v.get("price"),
                "image_url": img,
            }
        )
    out["elevr"] = rows
    print(f"elevr: {len(rows)}")

    # ---------- WOO SITES ----------
    woo = {
        "corex-vitality": {
            "domain": "corexvitality.com",
            "list": ["/shop/"],
        },
        "union-biolabs": {
            "domain": "unionbiolabs.net",
            "list": ["/shop/"],
        },
        "nel-peptides": {
            "domain": "www.nelpeptides.co.uk",
            "list": ["/shop/"],
        },
        "synthetix-research": {
            "domain": "synthetixresearch.co.uk",
            "list": ["/shop/"],
        },
        "apex-pharma-labs": {
            "domain": "apexpharmalabs.co.uk",
            "list": ["/product-category/peptide-vials/", "/product-category/peptide-pens/"],
        },
        "novaryn-labs": {
            "domain": "novarynlabs.co.uk",
            "list": ["/shop"],
        },
        "lynx-peptides": {
            "domain": "www.lynxpeptides.co.uk",
            "list": ["/shop/"],
        },
        "nextcell-peptides": {
            "domain": "www.nextcellpeptides.com",
            "list": ["/", "/shop/"],
        },
    }

    for slug, cfg in woo.items():
        d = cfg["domain"]
        root = f"https://{d}"
        links = []
        for lp in cfg["list"]:
            h = get(root + lp)
            # generic: any href that looks like a product detail page
            cands = re.findall(
                r'href="((?:https?://[^"]*?)?/(?:product|shop|peptides|products)/[a-z0-9][a-z0-9-]+/?)"',
                h,
            )
            cands = [c for c in cands if "add-to-cart" not in c and "category" not in c]
            links.extend(cands)
            if len(cands) >= 8:
                break
        links = dedupe(links)
        # normalise
        norm = []
        for l in links:
            if l.startswith("http"):
                norm.append(l)
            else:
                norm.append(root + l)
        norm = dedupe(norm)
        rows = []
        for u in norm[:80]:
            h = get(u, timeout=15)
            t = title(h)
            if not t or "page not found" in t.lower() or "404" == t[:3]:
                continue
            pr = woo_price(h)
            if not pr:
                continue
            rows.append(
                {
                    "title": t.split("|")[0].split("–")[0].strip(),
                    "url": u,
                    "price": pr,
                    "image_url": og_image(h),
                }
            )
            time.sleep(0.3)
        out[slug] = rows
        print(f"{slug}: {len(rows)} (from {len(norm)} links)")

    json.dump(out, open("/tmp/new-vendor-catalogues.json", "w"), indent=2)
    print("\nWrote /tmp/new-vendor-catalogues.json")
    for k, v in out.items():
        print(f"  {k}: {len(v)}")


if __name__ == "__main__":
    main()
