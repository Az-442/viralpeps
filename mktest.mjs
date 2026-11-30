import { neon } from "@neondatabase/serverless";
import fs from "fs";
const env = fs.readFileSync(process.env.HOME+"/.hermes/viralpeps/neon.env","utf8");
const url = env.match(/POSTGRES_URL\s*=\s*"?([^"\n]+)"?/)[1].trim();
const sql = neon(url);
const slug = 'zz-button-test';
await sql`DELETE FROM sellers WHERE slug = ${slug}`;
const r = await sql`INSERT INTO sellers (slug, name, email, active, commission_rate, created_at)
  VALUES (${slug}, 'Button Test Seller', 'buttontest@example.com', true, 20, now())
  RETURNING slug, name, active`;
console.log(JSON.stringify(r[0]));
