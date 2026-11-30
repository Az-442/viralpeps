#!/usr/bin/env python3
"""Build + send the weekly ViralPeps Price Drops campaign via MailerLite."""
import json
import os
import re
import sys
import urllib.error
import urllib.request
from datetime import date

ENV = "/Users/time4you/viralpeps/.env.local"
API = "https://connect.mailerlite.com/api"
GROUP_ID = "193000230078121276"
BASE = "https://viralpeps.co.uk"

DEALS = [
    {"name": "GHK-Cu 5mg", "slug": "ghk-cu", "pct": 98, "was": "£350.00", "now": "£7.85", "save": "£342.15", "supplier": "Nupex"},
    {"name": "Retatrutide 1mg", "slug": "retatrutide", "pct": 97, "was": "£489.00", "now": "£16.95", "save": "£472.05", "supplier": "Everything Peptides"},
    {"name": "Ipamorelin 300mcg", "slug": "ipamorelin", "pct": 97, "was": "£199.99", "now": "£6.99", "save": "£193.00", "supplier": "Research Peptides"},
    {"name": "Tirzepatide 2.5mg", "slug": "tirzepatide", "pct": 96, "was": "£345.00", "now": "£14.75", "save": "£330.25", "supplier": "Everything Peptides"},
    {"name": "KPV 10mg", "slug": "kpv", "pct": 96, "was": "£199.99", "now": "£8.20", "save": "£191.79", "supplier": "Everything Peptides"},
    {"name": "Semax 600mcg", "slug": "semax", "pct": 96, "was": "£199.99", "now": "£8.20", "save": "£191.79", "supplier": "Everything Peptides"},
    {"name": "Bacteriostatic Water", "slug": "bacteriostatic-water", "pct": 96, "was": "£26.00", "now": "£1.00", "save": "£25.00", "supplier": "Kingston Peptides"},
    {"name": "Thymalin 10mg", "slug": "thymalin", "pct": 96, "was": "£200.00", "now": "£9.00", "save": "£191.00", "supplier": "PeptidesNextDay"},
]

ACCENT = "#4f46e5"


def api_key():
    with open(ENV) as f:
        for line in f:
            if line.startswith("MAILERLITE_API_KEY"):
                return line.split("=", 1)[1].strip().strip('"').strip("'")
    sys.exit("MAILERLITE_API_KEY not found")


def call(path, payload=None, method=None):
    key = api_key()
    data = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request(API + path, data=data, method=method or ("POST" if data else "GET"))
    req.add_header("Authorization", "Bearer " + key)
    req.add_header("Content-Type", "application/json")
    req.add_header("Accept", "application/json")
    try:
        with urllib.request.urlopen(req) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code} on {path}: {e.read().decode()[:800]}")


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def build_html(deals):
    rows = []
    for d in deals:
        url = f"{BASE}/compounds/{d['slug']}"
        rows.append(f"""
        <tr>
          <td style="padding:0 0 14px 0;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e5e7eb;border-radius:12px;border-collapse:separate;">
              <tr>
                <td style="padding:18px 20px;">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td valign="top" style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;">
                        <span style="display:inline-block;background:#eef2ff;color:{ACCENT};font-size:12px;font-weight:700;padding:3px 9px;border-radius:999px;letter-spacing:.3px;">-{d['pct']}%</span>
                        <div style="font-size:17px;font-weight:700;color:#111827;margin:9px 0 3px;">{esc(d['name'])}</div>
                        <div style="font-size:13px;color:#6b7280;">Best price at {esc(d['supplier'])}</div>
                        <div style="margin-top:10px;font-size:14px;color:#374151;">
                          <span style="color:#9ca3af;text-decoration:line-through;">{d['was']}</span>
                          &nbsp;<span style="color:{ACCENT};font-weight:700;">{d['now']}</span>
                          &nbsp;<span style="color:#059669;font-weight:600;font-size:13px;">save {d['save']}</span>
                        </div>
                      </td>
                      <td valign="middle" align="right" style="padding-left:14px;white-space:nowrap;">
                        <a href="{url}" style="display:inline-block;background:{ACCENT};color:#ffffff;text-decoration:none;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:13px;font-weight:600;padding:10px 16px;border-radius:8px;">View &rarr;</a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>""")

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>This Week's Top Peptide Deals</title>
</head>
<body style="margin:0;padding:0;background:#ffffff;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;">
  <tr><td align="center" style="padding:32px 16px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

      <tr><td align="center" style="padding-bottom:8px;">
        <a href="{BASE}" style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:26px;font-weight:800;letter-spacing:3px;color:{ACCENT};text-decoration:none;">VIRALPEPS</a>
      </td></tr>
      <tr><td align="center" style="padding-bottom:28px;">
        <div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:13px;color:#6b7280;letter-spacing:.4px;">UK Peptide Price Comparison</div>
      </td></tr>

      <tr><td style="padding-bottom:22px;">
        <h1 style="margin:0 0 10px;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:24px;line-height:1.3;color:#111827;font-weight:700;">&#128293; This Week's Top Peptide Deals</h1>
        <p style="margin:0;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:#4b5563;">
          The biggest price gaps found across every UK supplier we track this week. Same compound, wildly different prices &mdash; here's where to buy.
        </p>
      </td></tr>

      <tr><td style="padding-bottom:22px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          {''.join(rows)}
        </table>
      </td></tr>

      <tr><td align="center" style="padding:6px 0 30px;">
        <a href="{BASE}" style="display:inline-block;background:{ACCENT};color:#ffffff;text-decoration:none;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;font-weight:700;padding:14px 32px;border-radius:10px;">View All Deals &rarr;</a>
      </td></tr>

      <tr><td style="border-top:1px solid #e5e7eb;padding-top:20px;">
        <p style="margin:0 0 8px;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:12px;line-height:1.6;color:#9ca3af;">
          Prices are checked daily and may change. ViralPeps is a price comparison service &mdash; we do not sell or supply peptides.
          Products listed are for research use only and are not intended for human consumption.
        </p>
        <p style="margin:0;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:12px;line-height:1.6;color:#9ca3af;">
          You're receiving this because you subscribed to price alerts at <a href="{BASE}" style="color:{ACCENT};text-decoration:none;">viralpeps.co.uk</a>.<br>
          <a href="{{$unsubscribe}}" style="color:#9ca3af;text-decoration:underline;">Unsubscribe</a>
        </p>
      </td></tr>

    </table>
  </td></tr>
</table>
</body>
</html>"""


def main():
    today = date.today().isoformat()
    name = f"Weekly Price Drops - {today}"
    html = build_html(DEALS)

    camp = call("/campaigns", {
        "name": name,
        "type": "regular",
        "emails": [{
            "subject": "🔥 This Week's Top Peptide Deals",
            "from_name": "ViralPeps",
            "from": "info@viralpeps.co.uk",
            "content": html,
        }],
        "groups": [GROUP_ID],
    })
    cid = camp["data"]["id"]
    print("CAMPAIGN_ID", cid)

    res = call(f"/campaigns/{cid}/schedule", {"delivery": "instant"})
    status = res.get("data", {}).get("status", "unknown")
    sent = res.get("data", {}).get("scheduled_for") or res.get("data", {}).get("sent_at") or "-"
    print(json.dumps({
        "name": name,
        "id": cid,
        "deals": len(DEALS),
        "status": status,
        "sent_info": sent,
    }, indent=2))


if __name__ == "__main__":
    main()
