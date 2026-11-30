import json, urllib.request, urllib.error, datetime

with open('/Users/time4you/viralpeps/.env.local') as f:
    for line in f:
        line = line.strip()
        if line.startswith('MAILERLITE_API_KEY'):
            KEY = line.split('=', 1)[1].strip().strip('"').strip("'")
            break

BASE = 'https://connect.mailerlite.com/api'

def api(path, method='GET', body=None):
    req = urllib.request.Request(
        BASE + path, method=method,
        headers={'Authorization': 'Bearer ' + KEY,
                 'Content-Type': 'application/json',
                 'Accept': 'application/json'},
        data=json.dumps(body).encode() if body else None)
    try:
        with urllib.request.urlopen(req) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()

today = datetime.date.today()
date_str = today.strftime('%d %B %Y')
campaign_name = f"ViralPeps Weekly - {today.isoformat()}"
subject = "ViralPeps Weekly — Top Deals & 127+ Verified Suppliers"

DEALS = [
    ("GHK-Cu 5mg", "Nupex", "£7.85", "£350.00", "£342.15", "-98%"),
    ("Retatrutide 1mg", "Everything Peptides", "£16.95", "£489.00", "£472.05", "-97%"),
    ("Ipamorelin 300mcg", "Research Peptides", "£6.99", "£199.99", "£193.00", "-97%"),
    ("Tirzepatide 2.5mg", "Everything Peptides", "£14.75", "£345.00", "£330.25", "-96%"),
    ("Tirzepatide 5mg", "Everything Peptides", "£24.50", "£420.00", "£395.50", "-94%"),
    ("Retatrutide 5mg", "PeptidesNextDay", "£49.99", "£610.00", "£560.01", "-92%"),
    ("BPC-157 10mg", "JGPep+", "£18.00", "£240.00", "£222.00", "-93%"),
    ("Anti-Aging Bundle", "VialVerse", "£89.00", "£360.00", "£271.00", "-75%"),
]

TREND = [
    ("GHK-Cu", "151 suppliers", "from £7.85"),
    ("BPC-157", "139 suppliers", "from £10.00"),
    ("MOTS-c", "138 suppliers", "from £0.00"),
    ("Retatrutide", "127 suppliers", "from £16.95"),
    ("TB-500", "123 suppliers", "from £0.00"),
    ("Tesamorelin", "119 suppliers", "from £14.25"),
]

NEWS = [
    ("10 new suppliers added", "Our database now covers 127+ verified UK suppliers — every one scored with an independent TrustScore out of 100 before listing."),
    ("160+ peptides tracked", "From GLP-1 agonists to cosmetic peptides, prices refresh daily across the full catalogue."),
    ("New peptides added", "Retatrutide, Tesamorelin and MOTS-c listings expanded this month — now 100+ supplier listings between them."),
]

def deal_rows():
    out = []
    for i, (p, s, price, was, save, pct) in enumerate(DEALS):
        bg = "#ffffff" if i % 2 == 0 else "#f9fafb"
        out.append(f"""
        <tr style="background:{bg};">
          <td style="padding:12px 8px;font-size:14px;color:#111827;font-weight:600;">{p}</td>
          <td style="padding:12px 8px;font-size:13px;color:#6b7280;">{s}</td>
          <td style="padding:12px 8px;font-size:14px;color:#4f46e5;font-weight:700;white-space:nowrap;">{price}</td>
          <td style="padding:12px 8px;font-size:13px;color:#9ca3af;text-decoration:line-through;white-space:nowrap;">{was}</td>
          <td style="padding:12px 8px;font-size:13px;font-weight:700;color:#059669;white-space:nowrap;">Save {save}</td>
          <td style="padding:12px 8px;font-size:12px;font-weight:700;color:#ffffff;background:#4f46e5;text-align:center;white-space:nowrap;">{pct}</td>
        </tr>""")
    return "\n".join(out)

def trend_rows():
    out = []
    for i, (p, s, price) in enumerate(TREND):
        bg = "#ffffff" if i % 2 == 0 else "#f9fafb"
        out.append(f"""
        <tr style="background:{bg};">
          <td style="padding:10px 8px;font-size:14px;color:#111827;font-weight:600;">{p}</td>
          <td style="padding:10px 8px;font-size:13px;color:#6b7280;">{s}</td>
          <td style="padding:10px 8px;font-size:14px;color:#4f46e5;font-weight:700;white-space:nowrap;">{price}</td>
        </tr>""")
    return "\n".join(out)

def news_blocks():
    out = []
    for title, body in NEWS:
        out.append(f"""
        <div style="margin:0 0 14px 0;padding:14px 16px;background:#f5f3ff;border-left:3px solid #4f46e5;border-radius:0 6px 6px 0;">
          <p style="margin:0 0 4px 0;font-size:14px;font-weight:700;color:#4f46e5;">{title}</p>
          <p style="margin:0;font-size:13px;line-height:1.6;color:#374151;">{body}</p>
        </div>""")
    return "\n".join(out)

html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{subject}</title>
</head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.08);">

  <!-- HEADER -->
  <tr>
    <td style="background:#4f46e5;padding:32px 28px;text-align:center;">
      <p style="margin:0;font-size:26px;font-weight:800;letter-spacing:2px;color:#ffffff;">VIRALPEPS</p>
      <p style="margin:6px 0 0 0;font-size:13px;color:#c7d2fe;letter-spacing:0.5px;">UK Peptide Price Comparison — Weekly Update</p>
    </td>
  </tr>

  <!-- INTRO -->
  <tr>
    <td style="padding:28px 28px 8px 28px;">
      <p style="margin:0 0 6px 0;font-size:12px;font-weight:700;color:#4f46e5;letter-spacing:1px;text-transform:uppercase;">Week of {date_str}</p>
      <h1 style="margin:0 0 12px 0;font-size:22px;line-height:1.3;color:#111827;font-weight:800;">This week's biggest price gaps</h1>
      <p style="margin:0;font-size:14px;line-height:1.7;color:#4b5563;">
        We now track <strong style="color:#111827;">160+ peptides</strong> across
        <strong style="color:#111827;">127+ verified UK suppliers</strong> — prices refreshed daily, no commissions, no paid rankings.
        Here's where the spread between cheapest and most expensive is widest right now.
      </p>
    </td>
  </tr>

  <!-- STATS -->
  <tr>
    <td style="padding:20px 28px 8px 28px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td width="25%" align="center" style="padding:10px 4px;">
            <p style="margin:0;font-size:20px;font-weight:800;color:#4f46e5;">160+</p>
            <p style="margin:2px 0 0 0;font-size:11px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Peptides</p>
          </td>
          <td width="25%" align="center" style="padding:10px 4px;">
            <p style="margin:0;font-size:20px;font-weight:800;color:#4f46e5;">127+</p>
            <p style="margin:2px 0 0 0;font-size:11px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Suppliers</p>
          </td>
          <td width="25%" align="center" style="padding:10px 4px;">
            <p style="margin:0;font-size:20px;font-weight:800;color:#4f46e5;">Daily</p>
            <p style="margin:2px 0 0 0;font-size:11px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Refreshed</p>
          </td>
          <td width="25%" align="center" style="padding:10px 4px;">
            <p style="margin:0;font-size:20px;font-weight:800;color:#4f46e5;">0</p>
            <p style="margin:2px 0 0 0;font-size:11px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Paid ranks</p>
          </td>
        </tr>
      </table>
    </td>
  </tr>

  <!-- PRICE DROPS -->
  <tr>
    <td style="padding:24px 28px 4px 28px;">
      <h2 style="margin:0 0 4px 0;font-size:17px;color:#111827;font-weight:800;">Price drop highlights</h2>
      <p style="margin:0 0 14px 0;font-size:13px;color:#6b7280;">Cheapest supplier vs. most expensive — same compound, same vial.</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
        <tr style="background:#111827;">
          <th align="left" style="padding:10px 8px;font-size:11px;color:#e5e7eb;text-transform:uppercase;letter-spacing:0.5px;">Compound</th>
          <th align="left" style="padding:10px 8px;font-size:11px;color:#e5e7eb;text-transform:uppercase;letter-spacing:0.5px;">Cheapest at</th>
          <th align="left" style="padding:10px 8px;font-size:11px;color:#e5e7eb;text-transform:uppercase;letter-spacing:0.5px;">Price</th>
          <th align="left" style="padding:10px 8px;font-size:11px;color:#e5e7eb;text-transform:uppercase;letter-spacing:0.5px;">Worst</th>
          <th align="left" style="padding:10px 8px;font-size:11px;color:#e5e7eb;text-transform:uppercase;letter-spacing:0.5px;">Save</th>
          <th align="center" style="padding:10px 8px;font-size:11px;color:#e5e7eb;text-transform:uppercase;letter-spacing:0.5px;">Gap</th>
        </tr>
        {deal_rows()}
      </table>
      <p style="margin:10px 0 0 0;font-size:12px;color:#9ca3af;">Prices checked daily. Always verify current pricing on the supplier page before ordering.</p>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:16px 0 0 0;">
        <tr><td style="background:#4f46e5;border-radius:8px;">
          <a href="https://viralpeps.co.uk/deals" style="display:inline-block;padding:13px 26px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">See all live deals →</a>
        </td></tr>
      </table>
    </td>
  </tr>

  <!-- NEWS -->
  <tr>
    <td style="padding:28px 28px 4px 28px;">
      <h2 style="margin:0 0 14px 0;font-size:17px;color:#111827;font-weight:800;">New suppliers &amp; updates</h2>
      {news_blocks()}
    </td>
  </tr>

  <!-- TRENDING -->
  <tr>
    <td style="padding:20px 28px 4px 28px;">
      <h2 style="margin:0 0 4px 0;font-size:17px;color:#111827;font-weight:800;">Trending research</h2>
      <p style="margin:0 0 14px 0;font-size:13px;color:#6b7280;">The compounds researchers are comparing most this week.</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
        <tr style="background:#111827;">
          <th align="left" style="padding:10px 8px;font-size:11px;color:#e5e7eb;text-transform:uppercase;letter-spacing:0.5px;">Compound</th>
          <th align="left" style="padding:10px 8px;font-size:11px;color:#e5e7eb;text-transform:uppercase;letter-spacing:0.5px;">Coverage</th>
          <th align="left" style="padding:10px 8px;font-size:11px;color:#e5e7eb;text-transform:uppercase;letter-spacing:0.5px;">Best price</th>
        </tr>
        {trend_rows()}
      </table>
    </td>
  </tr>

  <!-- LINKS -->
  <tr>
    <td style="padding:26px 28px 8px 28px;">
      <h2 style="margin:0 0 12px 0;font-size:17px;color:#111827;font-weight:800;">Useful links</h2>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td width="50%" style="padding:0 6px 10px 0;">
            <a href="https://viralpeps.co.uk/peptides" style="display:block;padding:12px 14px;background:#f5f3ff;border-radius:8px;font-size:13px;font-weight:600;color:#4f46e5;text-decoration:none;">Browse all peptides →</a>
          </td>
          <td width="50%" style="padding:0 0 10px 6px;">
            <a href="https://viralpeps.co.uk/suppliers" style="display:block;padding:12px 14px;background:#f5f3ff;border-radius:8px;font-size:13px;font-weight:600;color:#4f46e5;text-decoration:none;">Supplier TrustScores →</a>
          </td>
        </tr>
        <tr>
          <td width="50%" style="padding:0 6px 10px 0;">
            <a href="https://viralpeps.co.uk/deals" style="display:block;padding:12px 14px;background:#f5f3ff;border-radius:8px;font-size:13px;font-weight:600;color:#4f46e5;text-decoration:none;">Top deals today →</a>
          </td>
          <td width="50%" style="padding:0 0 10px 6px;">
            <a href="https://viralpeps.co.uk/research" style="display:block;padding:12px 14px;background:#f5f3ff;border-radius:8px;font-size:13px;font-weight:600;color:#4f46e5;text-decoration:none;">Research library →</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>

  <!-- FOOTER -->
  <tr>
    <td style="padding:24px 28px 8px 28px;border-top:1px solid #e5e7eb;">
      <p style="margin:0 0 8px 0;font-size:11px;line-height:1.6;color:#9ca3af;">
        <strong style="color:#6b7280;">Research use only.</strong> All compounds listed on ViralPeps are sold for laboratory research purposes only — not for human or veterinary consumption. ViralPeps is an independent price comparison service and does not sell products. We receive no commission for supplier listings or rankings.
      </p>
      <p style="margin:0 0 8px 0;font-size:11px;color:#9ca3af;">
        You're receiving this because you downloaded a ViralPeps guide and subscribed to weekly updates.
      </p>
    </td>
  </tr>
  <tr>
    <td style="padding:0 28px 24px 28px;">
      <!--UNSUBSCRIBE-->
    </td>
  </tr>

  <tr>
    <td style="background:#f9fafb;padding:18px 28px;text-align:center;border-top:1px solid #e5e7eb;">
      <p style="margin:0;font-size:12px;color:#6b7280;">ViralPeps · United Kingdom</p>
      <p style="margin:4px 0 0 0;font-size:12px;color:#9ca3af;">
        <a href="https://viralpeps.co.uk" style="color:#4f46e5;text-decoration:none;">viralpeps.co.uk</a>
      </p>
    </td>
  </tr>

</table>
</td></tr>
</table>
</body>
</html>"""

payload = {
    "name": campaign_name,
    "type": "regular",
    "emails": [{
        "subject": subject,
        "from_name": "ViralPeps",
        "from": "info@viralpeps.co.uk",
        "content": html,
    }],
    "segments": ["193155917484656413"],
}

status, resp = api('/campaigns', 'POST', payload)
print("CREATE_STATUS", status)
if status not in (200, 201):
    print("CREATE_ERROR", resp)
    raise SystemExit(1)

cid = resp['data']['id']
print("CAMPAIGN_ID", cid)
print("CAMPAIGN_NAME", resp['data'].get('name'))

# save body for audit
with open('/tmp/vp_campaign.html', 'w') as f:
    f.write(html)

sstatus, sresp = api(f'/campaigns/{cid}/schedule', 'POST', {"delivery": "instant"})
print("SCHEDULE_STATUS", sstatus)
print("SCHEDULE_RESP", json.dumps(sresp)[:1200] if isinstance(sresp, (dict, list)) else sresp)
