import { NextRequest, NextResponse } from "next/server";
import { sql } from "@vercel/postgres";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/vendors/coas?vendor=<slug>
// Public: returns the per-product COAs a vendor has saved from their seller
// dashboard so the vendor page can show them. Only rows with a COA url or a
// lab-tested flag are returned — never an empty stub.
export async function GET(request: NextRequest) {
  const vendor = request.nextUrl.searchParams.get("vendor")?.trim() ?? "";
  if (!vendor) {
    return NextResponse.json({ ok: false, error: "vendor required" }, { status: 400 });
  }
  try {
    const r = await sql`
      SELECT compound_slug, dosage, lab_tested, provider, coa_url, updated_at
      FROM coas
      WHERE vendor_slug = ${vendor}
        AND (coa_url IS NOT NULL AND coa_url <> '')
      ORDER BY compound_slug, dosage
    `;
    const coas = r.rows.map((x) => ({
      compoundSlug: x.compound_slug as string,
      dosage: (x.dosage as string) ?? "",
      labTested: x.lab_tested === true,
      provider: (x.provider as string) ?? null,
      coaUrl: x.coa_url as string,
      updatedAt: x.updated_at ? new Date(x.updated_at as string).toISOString() : null,
    }));
    return NextResponse.json({ ok: true, coas });
  } catch {
    return NextResponse.json({ ok: true, coas: [] });
  }
}
