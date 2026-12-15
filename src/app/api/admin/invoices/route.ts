import { NextRequest, NextResponse } from "next/server";
import { sql } from "@vercel/postgres";
import { setInvoiceStatus } from "@/lib/invoices";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// POST /api/admin/invoices — owner marks an invoice paid or reopens it.
//
// The owner auth gate is currently disabled (OWNER_GATE_DISABLED=true) pending
// the supplier rollout; when it is re-enabled this route must gain the same
// owner-session check as /api/admin/sellers.
export async function POST(request: NextRequest) {
  let body: { id?: unknown; status?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const id = Number(body.id);
  const status = String(body.status ?? "");
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ ok: false, error: "Invalid invoice id" }, { status: 400 });
  }
  if (status !== "paid" && status !== "outstanding") {
    return NextResponse.json({ ok: false, error: "Status must be paid or outstanding" }, { status: 400 });
  }

  try {
    const invoice = await setInvoiceStatus(id, status);
    if (!invoice) {
      return NextResponse.json({ ok: false, error: "Invoice not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true, invoice });
  } catch (e) {
    return NextResponse.json({ ok: false, error: (e as Error).message }, { status: 500 });
  }
}
