import { NextRequest, NextResponse } from "next/server";
import { sql } from "@vercel/postgres";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/vendors/overrides?vendor=<slug>  (public, read-only)
// Returns the listings a supplier has hidden from their seller dashboard, plus
// any stock/url overrides. Used to filter/dedupe the public comparison tables,
// which are force-static and therefore cannot read Postgres at build time.
export async function GET(request: NextRequest) {
  const vendor = request.nextUrl.searchParams.get("vendor")?.trim() ?? "";
  try {
    let rows: Array<Record<string, unknown>> = [];
    if (vendor) {
      const r = await sql`
        SELECT compound_slug, dosage, hidden, url, in_stock
        FROM seller_product_overrides WHERE seller_slug = ${vendor}
      `;
      rows = r.rows as Array<Record<string, unknown>>;
    } else {
      const r = await sql`
        SELECT seller_slug, compound_slug, dosage, hidden, url, in_stock
        FROM seller_product_overrides
      `;
      rows = r.rows as Array<Record<string, unknown>>;
    }
    const out = rows.map((x) => ({
      vendorSlug: (x.seller_slug as string) ?? vendor,
      compoundSlug: x.compound_slug as string,
      dosage: (x.dosage as string) ?? "",
      hidden: x.hidden === true,
      url: (x.url as string) ?? null,
      inStock: x.in_stock == null ? null : x.in_stock === true,
    }));
    return NextResponse.json({ ok: true, overrides: out });
  } catch {
    return NextResponse.json({ ok: true, overrides: [] });
  }
}
