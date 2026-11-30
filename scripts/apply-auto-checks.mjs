// Apply owner-set automated TrustScore signals to vendors.json → live score.
//
// getTrustScore() is a SYNC function reading src/data/vendors.json (called from
// ~10 sites, including client components), so an owner override cannot be a
// live DB read. The buttons in /admin → Registered sellers write to
// seller_profiles; this script copies those approved values into
// vendors.json `_autoChecks`, then commits + pushes so Vercel redeploys.
//
// Run locally after clicking the buttons:
//   node scripts/apply-auto-checks.mjs           # write + commit + push
//   node scripts/apply-auto-checks.mjs --dry     # preview only
//
// Safe to re-run: only vendors whose checks actually differ are touched.

import { readFileSync, writeFileSync } from "fs";
import { execSync } from "child_process";
import { createClient } from "@vercel/postgres";

const DRY = process.argv.includes("--dry");
const REPO = "/Users/time4you/viralpeps";
const VENDORS_PATH = `${REPO}/src/data/vendors.json`;

function loadConnStr() {
  const env = readFileSync("/Users/time4you/.hermes/viralpeps/neon.env", "utf8");
  const m = env.match(/POSTGRES_URL_NON_POOLING=(.+)/);
  if (!m) throw new Error("POSTGRES_URL_NON_POOLING not found in neon.env");
  return m[1].trim();
}

// seller_profiles column → vendors.json `_autoChecks` key
// contact is proven by a non-empty contact_email / contact_phone row.
const MAP = [
  { key: "coa", col: "coa_verified", type: "bool" },
  { key: "reviews", col: "reviews_verified", type: "bool" },
  { key: "ruo", col: "ruo_statement", type: "text" },
  { key: "shipping", col: "shipping_info", type: "text" },
  { key: "domain", col: "domain_verified", type: "bool" },
  { key: "contact", col: "contact_email", type: "text" },
];

const client = createClient({ connectionString: loadConnStr() });
await client.connect();

const cols = MAP.map((m) => m.col).join(", ");
const { rows } = await client.query(
  `SELECT seller_slug, ${cols} FROM seller_profiles`
);
await client.end();

if (rows.length === 0) {
  console.log("No seller_profiles rows — nothing to apply.");
  process.exit(0);
}

const vendors = JSON.parse(readFileSync(VENDORS_PATH, "utf8"));
const bySlug = new Map();
for (const v of vendors) if (v.slug) bySlug.set(v.slug, v);

const changes = [];
for (const row of rows) {
  const v = bySlug.get(row.seller_slug);
  if (!v) {
    console.log(`SKIP ${row.seller_slug} — no vendor with that slug in vendors.json`);
    continue;
  }
  v._autoChecks = v._autoChecks || {};
  for (const { key, col, type } of MAP) {
    const raw = row[col];
    const next = type === "bool" ? raw === true : raw != null && String(raw).trim() !== "";
    const prev = v._autoChecks[key] === true;
    if (next !== prev) {
      changes.push({ slug: row.seller_slug, key, from: prev, to: next });
      v._autoChecks[key] = next;
    }
  }
}

if (changes.length === 0) {
  console.log("No changes — vendors.json already matches seller_profiles.");
  process.exit(0);
}

console.log(`${changes.length} change(s):`);
for (const c of changes) console.log(`  ${c.slug}  ${c.key}: ${c.from} → ${c.to}`);

if (DRY) {
  console.log("\n--dry: nothing written.");
  process.exit(0);
}

writeFileSync(VENDORS_PATH, JSON.stringify(vendors, null, 2) + "\n");
console.log(`\nWrote ${VENDORS_PATH}`);

try {
  execSync("git add src/data/vendors.json", { cwd: REPO, stdio: "inherit" });
  execSync(
    `git commit -m "TrustScore: apply owner auto-check overrides (${changes.length} signal(s))"`,
    { cwd: REPO, stdio: "inherit" }
  );
  execSync("git push origin main", { cwd: REPO, stdio: "inherit" });
  console.log("Pushed — Vercel redeploying. Score updates in ~2 min.");
} catch (e) {
  console.error("Git step failed — file IS written, commit/push manually:", e.message);
  process.exit(1);
}
