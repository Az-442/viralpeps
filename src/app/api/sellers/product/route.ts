import { NextRequest, NextResponse } from "next/server";
import { sql } from "@vercel/postgres";
import { findSellerBySession } from "@/lib/seller-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COOKIE = "vp_seller_session";

// POST /api/sellers/product — seller hides/shows one of their own listings.
//
// The dashboard's Visible/Hidden toggle used to be client-only state: it
// flipped the switch, reset on refresh, and changed nothing on the site.
//
// A hidden listing is excluded from the public comparison tables. We store a
// row per (seller, compound, dosage) rather than editing compounds.json (which
// the price scraper owns and rewrites nightly).

async function ensureSchema() {
  await sql`
    CREATE TABLE IF NOT EXISTS seller_product_overrides (
      id            serial PRIMARY KEY,
      seller_slug   text NOT NULL,
      compound_slug text NOT NULL,
      dosage        text NOT NULL DEFAULT '',
      hidden        boolean NOT NULL DEFAULT false,
      url           text,
      in_stock      boolean,
      updated_at    timestamptz NOT NULL DEFAULT now(),
      UNIQUE (seller_slug, compound_slug, dosage)
    )
  `;
  // Added later — the edit screen also saves the product URL and stock flag.
  await sql`ALTER TABLE seller_product_overrides ADD COLUMN IF NOT EXISTS url text`;
  await sql`ALTER TABLE seller_product_overrides ADD COLUMN IF NOT EXISTS in_stock boolean`;
}

export async function GET(request: NextRequest) {
  const token = request.cookies.get(COOKIE)?.value ?? null;
  const seller = await findSellerBySession(token);
  if (!seller) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });

  try {
    await ensureSchema();
    const r = await sql`
      SELECT compound_slug, dosage FROM seller_product_overrides
      WHERE seller_slug = ${seller.slug} AND hidden = true
    `;
    return NextResponse.json({
      ok: true,
      hidden: (r.rows as Array<{ compound_slug: string; dosage: string }>).map(
        (x) => `${x.compound_slug}__${String(x.dosage ?? "").trim()}`
      ),
    });
  } catch (e) {
    return NextResponse.json({ ok: false, error: "server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const token = request.cookies.get(COOKIE)?.value ?? null;
  const seller = await findSellerBySession(token);
  if (!seller) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });

  let body: { compoundSlug?: string; dosage?: string; hidden?: boolean; url?: string; inStock?: boolean };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad request" }, { status: 400 });
  }

  const compoundSlug = typeof body.compoundSlug === "string" ? body.compoundSlug.trim() : "";
  const dosage = typeof body.dosage === "string" ? body.dosage.trim() : "";
  if (!compoundSlug) return NextResponse.json({ ok: false, error: "compoundSlug required" }, { status: 400 });

  const hasHidden = typeof body.hidden === "boolean";
  const hasUrl = typeof body.url === "string";
  const hasStock = typeof body.inStock === "boolean";

  try {
    await ensureSchema();

    // Upsert the row, only touching the columns actually supplied so a toggle
    // does not wipe the URL and vice versa.
    await sql`
      INSERT INTO seller_product_overrides (seller_slug, compound_slug, dosage, hidden)
      VALUES (${seller.slug}, ${compoundSlug}, ${dosage}, ${hasHidden ? (body.hidden as boolean) : false})
      ON CONFLICT (seller_slug, compound_slug, dosage) DO NOTHING
    `;
    if (hasHidden) {
      await sql`
        UPDATE seller_product_overrides SET hidden = ${body.hidden as boolean}, updated_at = now()
        WHERE seller_slug = ${seller.slug} AND compound_slug = ${compoundSlug} AND dosage = ${dosage}
      `;
    }
    if (hasUrl) {
      await sql`
        UPDATE seller_product_overrides SET url = ${body.url as string}, updated_at = now()
        WHERE seller_slug = ${seller.slug} AND compound_slug = ${compoundSlug} AND dosage = ${dosage}
      `;
    }
    if (hasStock) {
      await sql`
        UPDATE seller_product_overrides SET in_stock = ${body.inStock as boolean}, updated_at = now()
        WHERE seller_slug = ${seller.slug} AND compound_slug = ${compoundSlug} AND dosage = ${dosage}
      `;
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false, error: "server error" }, { status: 500 });
  }
}
