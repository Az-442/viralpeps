2026-12-14 — ViralPeps Weekly newsletter — BLOCKED (account terminated, nothing sent)

MailerLite GET /api/account -> status: terminated, updated_at 2026-08-14 18:08:38 (frozen).
POST /api/campaigns -> 403 "Not available on closed or terminated account".
Schedule probe on existing draft 195409373152937192 -> 403 "Account is not active yet".
No campaign created. No email sent.

Segment "All Subscribers" 193155917484656413 = 7 subscribers.
Groups: Price Drops 5, Newsletter 4, GLP-1 Chart 1, Recon Guide 1, Tool Results 1 = 12 active.

Newsletter HTML rebuilt from live homepage and staged (render-checked):
/Users/time4you/viralpeps/newsletter-2026-12-14.html (16,479 bytes)
Subject: "ViralPeps Weekly — Novaryn Labs enters the deals board"

Live site numbers this run: 160+ peptides / 136+ verified UK suppliers.

Top deals (8):
  Glow (Novaryn Labs) £299.99 -> £3.99  -99%
  GHK-Cu 5mg (Everything Peptides) £350.00 -> £7.65  -98%
  Semax 600mcg (Novaryn Labs) £199.99 -> £3.99  -98%
  KLOW (Novaryn Labs) £176.00 -> £3.99  -98%
  Tirzepatide 2.5mg (Everything Peptides) £345.00 -> £11.20  -97%
  Retatrutide 1mg (Everything Peptides) £489.00 -> £14.85  -97%
  Ipamorelin 300mcg (Everything Peptides) £199.99 -> £5.50  -97%
  5-Amino-1MQ 50mg (Everything Peptides) £220.00 -> £6.05  -97%

Trending: GHK-Cu 162 / BPC-157 152 / MOTS-c 147 / Retatrutide 140 / TB-500 129 / Tesamorelin 126.
Top suppliers: VialVerse 85, SPX Labs 75, JGPep+ 75, United Peptides 75.

To fix: reactivate MailerLite account (support) OR migrate ESP. Once status == active,
POST the staged HTML to /api/campaigns then /campaigns/{id}/schedule {"delivery":"instant"}.
