# VP — stop the Neon quota burning again on reset

**Why the quota blew (root cause):** `/admin` ran an **unbounded** query on every page load:

```sql
SELECT vendor_slug, extract(epoch from created_at) * 1000 AS t
FROM clicks WHERE traffic_class = 'human'
```

At ~20k clicks that is the **entire clicks table** returned to Vercel on every single render.
Plus `/sellers/<slug>` runs 6 separate queries per load, and the click-rate-limit query
(`count(*) FILTER ... created_at > now() - interval ...`) scans the whole table each click.

## Caps applied (deferred — NOT deployed while DB is parked)

1. **`/admin` raw-click series**: `WHERE created_at > now() - interval '90 days'` → max 90-day payload,
   plus at most 500 rows per vendor:
   ```sql
   SELECT vendor_slug, extract(epoch from created_at) * 1000 AS t
   FROM clicks
   WHERE traffic_class = 'human' AND created_at > now() - interval '90 days'
   ORDER BY created_at DESC
   ```
2. **`/admin` rendering**: `export const revalidate = 60` (was `force-dynamic`) so a dashboard render
   is not re-run on every refresh.
3. **`/sellers/<slug>` raw click list**: `ORDER BY created_at DESC LIMIT 500` instead of "No LIMIT".
4. **`/sellers/<slug>`**: `revalidate = 30` (optional; dashboard is session-gated so leave dynamic).

## Verification (after DB resets)

- `curl -s -o /dev/null -w "%{http_code}" https://www.viralpeps.co.uk/admin` → 200
- `click-rate-limit` test: one `/go/` click → row written, rate-limited afterwards.
- Confirm `SELECT count(*) FROM clicks` doesn't drop more than the incident-window loss.

## Notes

- No code changes were made or committed on 19 Dec ("scrap this until it resets").
- Crons: `c9ead3454fda` (claim + profile-review notifier, 30-min) is **PAUSED**. Resume it after
  the DB reset or it will just error every 30 minutes again.
- The unbounded cataloguing query is **still live in the repo** — it must be capped before any
  traffic resumes, or the reset will blow again on the first dashboard refresh.
