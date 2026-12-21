2026-12-21 — ViralPeps Weekly newsletter — BLOCKED (account terminated, nothing sent)

MailerLite GET /api/account -> status: terminated, plan Free, updated_at 2026-08-14 18:08:38 (frozen).
POST /api/campaigns -> 403 "Not available on closed or terminated account".
Health probe: schedule on existing draft 195409373152937192 -> 403 "Account is not active yet".
No campaign created. No email sent. (20th+ consecutive week blocked.)

Segment "All Subscribers" 193155917484656413 = 7 subscribers.
Groups: Price Drops 5, Newsletter 4, GLP-1 Chart 1, Recon Guide 1, Tool Results 1 = 12 active.
Note: /segments reports All Subscribers total 7; /groups sum is 12 — each endpoint counted separately.

Newsletter HTML rebuilt from live homepage and staged:
/Users/time4you/viralpeps/newsletter-2026-12-21.html (17,376 bytes)
Subject: "ViralPeps Weekly — New Suppliers & Top Deals"
From: ViralPeps <info@viralpeps.co.uk> · Segment: 193155917484656413
Verified: 8 deal rows, 0 "at at" keyword-as-value rows, 0 "££", 1 {$unsubscribe}, VIRALPEPS header.

Live site numbers this run: 138+ peptides / 136+ verified UK suppliers (peptides DOWN 160->138).

Top deals (8) — same set as 2026-12-14, KLOW price moved:
  Glow (Novaryn Labs) £299.99 -> £3.99  -99%
  GHK-Cu 5mg (Everything Peptides) £350.00 -> £7.65  -98%
  Semax 600mcg (Novaryn Labs) £199.99 -> £3.99  -98%
  KLOW (Novaryn Labs) £159.99 -> £3.99  -98%   (was £176.00 on 14 Dec)
  Tirzepatide 2.5mg (Everything Peptides) £345.00 -> £11.20  -97%
  Retatrutide 1mg (Everything Peptides) £489.00 -> £14.85  -97%
  Ipamorelin 300mcg (Everything Peptides) £199.99 -> £5.50  -97%
  5-Amino-1MQ 50mg (Everything Peptides) £220.00 -> £6.05  -97%

Trending (Most Compared This Week): GHK-Cu 160 / BPC-157 150 / MOTS-c 145 / Retatrutide 133 /
TB-500 129 / Tesamorelin 121 suppliers.
Top suppliers: VialVerse 85 (46 products), SPX Labs 75, JGPep+ 75 (8 products), United Peptides 75.

To fix: reactivate MailerLite account (support) OR migrate ESP. Once status == active,
POST the staged HTML to /api/campaigns then /campaigns/{id}/schedule {"delivery":"instant"}.
Probe script: /tmp/vp_news_send_1221.py (rebuilds payload from the staged HTML, aborts on 403).
