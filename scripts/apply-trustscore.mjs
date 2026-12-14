// One command to push owner-approved TrustScore signals live.
//
// The owner approves in /admin (entity/payment claims via profile-review, and
// the automated signal overrides). Both live in Postgres; the score is read
// from src/data/vendors.json by a SYNC function. So approving does not move
// the score until these two scripts run. This wrapper runs both, then reports
// what changed.
//
//   node scripts/apply-trustscore.mjs         # apply + commit + push
//   node scripts/apply-trustscore.mjs --dry   # preview only

import { execSync } from "child_process";

const DRY = process.argv.includes("--dry");
const REPO = "/Users/time4you/viralpeps";

function run(script) {
  const args = DRY ? "--dry" : "";
  console.log(`\n── ${script} ${args}`.trim());
  try {
    const out = execSync(`node scripts/${script} ${args}`, {
      cwd: REPO,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    process.stdout.write(out);
  } catch (e) {
    process.stdout.write(e.stdout || "");
    console.error(e.stderr || e.message);
  }
}

run("apply-verified-entity.mjs");
run("apply-auto-checks.mjs");

if (!DRY) {
  console.log("\nDone. Vercel redeploys on push; the TrustScore updates in ~2 min.");
}
