# ViralPeps Weekly Newsletter — BLOCKED

**Date:** 2026-11-30
**Status:** BLOCKED — MailerLite account terminated. Campaign NOT created, NOT sent.

## Blocker
- MailerLite account ID `2509467` ("Viral Peps", info@viralpeps.co.uk) has `status: "terminated"`.
- Account last updated `2026-08-14 18:08:38`.
- `POST /campaigns` returns `403 {"message": "Not available on closed or terminated account"}`.
- Reproduced with a minimal 1-line payload → confirmed account-level block, not a content/payload issue.
- Read endpoints (segments, groups, subscribers, campaigns, fields) still return 200.

## Evidence
- Last campaign in account: `ViralPeps Weekly - 2026-08-10` (id 195409373152937192) — status `draft`, `stopped_at 2026-08-10 10:15:15`.
  So sending has been failing since around 10 Aug 2026.
- Target segment `193155917484656413` "All Subscribers" = 7 members. 7 active subscribers total.
- Groups: GLP-1 Chart (1), Newsletter (4), Price Drops (5) + others.
- Account still has API access, so the key in `.env.local` is valid.

## What is ready to send
- Script: `scripts/vp_send_newsletter.py` — builds the HTML and creates+schedules the campaign.
  It will work unchanged the moment the account is reinstated or a new key/account is supplied.
- Rendered HTML saved to `/tmp/vp_campaign.html`.
- Subject: "ViralPeps Weekly — Top Deals & 127+ Verified Suppliers"
- From: ViralPeps <info@viralpeps.co.uk>
- Segment: 193155917484656413 (All Subscribers)

## Content gathered from viralpeps.co.uk (2026-11-30)
- 160+ peptides tracked, 127+ verified suppliers, prices refreshed daily.
- Top deals: GHK-Cu 5mg £7.85 at Nupex (-98%, save £342.15); Retatrutide 1mg £16.95
  Everything Peptides (-97%); Ipamorelin 300mcg £6.99 Research Peptides (-97%);
  Tirzepatide 2.5mg £14.75 Everything Peptides (-96%).
- Trending: GHK-Cu (151 suppliers), BPC-157 (139), MOTS-c (138), Retatrutide (127),
  TB-500 (123), Tesamorelin (119).
- Top supplier by TrustScore: VialVerse (85), then SPX Labs, JGPep+, United Peptides (75).

## Fix required (Azar)
1. Log into MailerLite and check the account status / any suspension email.
2. Either request reinstatement, or create a new MailerLite account + key and update
   `/Users/time4you/viralpeps/.env.local` (`MAILERLITE_API_KEY`) and the segment ID in
   `scripts/vp_send_newsletter.py`.

## Paused check
The weekly cron should stay paused or be switched to a no-op until the account is restored,
otherwise it will fail the same way every week.
