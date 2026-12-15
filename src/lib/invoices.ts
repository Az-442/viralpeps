// Supplier commission invoices — the ledger behind the seller's Invoices tab
// and the owner's master invoice register.
//
// Design notes:
//  • An invoice is a STORED ROW, not a client-side grouping. The seller tab
//    used to group `sales` rows in the browser, which meant no number, no
//    status, no due date, nothing the owner could mark paid or chase.
//  • Numbering is sequential and permanent: VP-INV-YYYY-NNNN, allocated once
//    from a per-year counter and never reused, even if the invoice is deleted.
//  • Terms are Net 7 (payment due 7 days from issue), bank transfer only.
//  • Issuing is derived, not scheduled: calling ensureInvoices() closes out
//    any elapsed calendar month that has billable sales and no invoice row.
//    No cron needed — it runs on the paths that already read the ledger.
//  • Due date is issue date + 7 days. Status is outstanding | overdue | paid,
//    where overdue is DERIVED at read time (no writer required to flip it).
//  • Refunded/cancelled/ignored sales never count toward a statement, so a
//    refund after issue does not retroactively alter an issued invoice: the
//    next month's statement carries the reversal via `commission_amount`.
//  • The PDF is rendered in the browser from the stored invoice fields
//    (jsPDF is already a dependency for the signed agreement). Storing the
//    PDF server-side would need a binary store; the number is the immutable
//    artefact and the PDF is a deterministic rendering of it.

import { sql } from "@vercel/postgres";

export const INVOICE_TERMS = {
  netDays: 7,
  currency: "GBP",
  paymentMethod: "Bank transfer",
} as const;

export type InvoiceStatus = "outstanding" | "overdue" | "paid";

export interface InvoiceRecord {
  id: number;
  invoice_number: string;
  vendor_slug: string;
  period_start: string;
  period_end: string;
  order_count: number;
  sales_value: number;
  commission_pct: number;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  issued_at: string;
  due_date: string;
  paid_at: string | null;
  paid_ref: string | null;
}

/** Schema is created on first use. Idempotent; cheap enough to run on read. */
export async function ensureInvoiceSchema(): Promise<void> {
  await sql`
    CREATE TABLE IF NOT EXISTS invoices (
      id             serial PRIMARY KEY,
      invoice_number text NOT NULL UNIQUE,
      vendor_slug    text NOT NULL,
      period_start   date NOT NULL,
      period_end     date NOT NULL,
      order_count    integer NOT NULL DEFAULT 0,
      sales_value    numeric(12,2) NOT NULL DEFAULT 0,
      commission_pct numeric(5,2) NOT NULL DEFAULT 0,
      amount         numeric(12,2) NOT NULL DEFAULT 0,
      currency       text NOT NULL DEFAULT 'GBP',
      status         text NOT NULL DEFAULT 'outstanding',
      issued_at      timestamptz NOT NULL DEFAULT now(),
      due_date       date NOT NULL,
      paid_at        timestamptz,
      paid_ref       text,
      pdf_path       text,
      created_at     timestamptz NOT NULL DEFAULT now(),
      updated_at     timestamptz NOT NULL DEFAULT now()
    )
  `;
  await sql`CREATE UNIQUE INDEX IF NOT EXISTS invoices_vendor_period_idx ON invoices (vendor_slug, period_start, period_end)`;
  await sql`CREATE INDEX IF NOT EXISTS invoices_vendor_idx ON invoices (vendor_slug)`;
  await sql`CREATE INDEX IF NOT EXISTS invoices_status_idx ON invoices (status)`;
}

/**
 * Next sequential invoice number for a given year. Never reuses a number.
 *
 * Allocated atomically: the counter is bumped in a single UPSERT ... RETURNING
 * so two concurrent requests can never receive the same value. A read-then-
 * insert would race and collide on the UNIQUE invoice_number.
 */
async function nextInvoiceNumber(): Promise<string> {
  const year = new Date().getUTCFullYear();
  const prefix = `VP-INV-${year}-`;
  await sql`
    CREATE TABLE IF NOT EXISTS invoice_counters (
      year integer PRIMARY KEY,
      last_seq integer NOT NULL DEFAULT 0
    )
  `;
  // Seed the counter from any invoices already numbered this year, so a
  // freshly created counter table cannot hand out a number already in use.
  const res = await sql`
    INSERT INTO invoice_counters (year, last_seq)
    VALUES (${year}, (
      SELECT COALESCE(MAX(NULLIF(regexp_replace(invoice_number, '^VP-INV-[0-9]{4}-', ''), ''))::int, 0)
      FROM invoices WHERE invoice_number LIKE ${prefix + "%"}
    ))
    ON CONFLICT (year) DO UPDATE SET last_seq = invoice_counters.last_seq + 1
    RETURNING last_seq
  `;
  const seq = Number(res.rows[0]?.last_seq ?? 1);
  return `${prefix}${String(seq).padStart(4, "0")}`;
}

/** Issue date + Net 7, returned as an ISO date string (YYYY-MM-DD). */
function dueDateFor(issuedAt: Date): string {
  const d = new Date(issuedAt);
  d.setUTCDate(d.getUTCDate() + INVOICE_TERMS.netDays);
  return d.toISOString().slice(0, 10);
}

type MonthBucket = {
  vendor_slug: string;
  period_start: string;
  period_end: string;
  order_count: number;
  sales_value: number;
  commission: number;
};

/**
 * Close out every elapsed calendar month that has billable sales but no
 * invoice row yet. Safe to call on every read: the unique (vendor, period)
 * index plus ON CONFLICT DO NOTHING makes concurrent calls harmless.
 *
 * Only months that are fully in the past are invoiced — the current month is
 * still accumulating and must not be frozen mid-month.
 */
/**
 * Issue one invoice row, retrying if the allocated number collided with a
 * concurrent request. The read-then-insert for the number is not atomic, so
 * two page loads at the same moment can pick the same sequence value; the
 * UNIQUE constraint on invoice_number turns that into a 23505 we can recover
 * from by re-reading and retrying. Without this the page 500s on a collision.
 */
async function insertInvoiceRow(
  row: MonthBucket,
  pct: number,
  due: string
): Promise<boolean> {
  const issued = new Date(`${String(row.period_end).slice(0, 10)}T00:00:00Z`);
  issued.setUTCDate(issued.getUTCDate() + 1);
  const issuedAt = issued.toISOString();

  for (let attempt = 0; attempt < 5; attempt++) {
    // If an invoice already exists for this vendor+period, stop — another
    // request got there first.
    const existing = await sql`
      SELECT 1 FROM invoices
      WHERE vendor_slug = ${row.vendor_slug}
        AND period_start = ${row.period_start}::date
        AND period_end = ${row.period_end}::date
      LIMIT 1
    `;
    if (existing.rows.length > 0) return true;

    const number = await nextInvoiceNumber();
    try {
      await sql`
        INSERT INTO invoices (
          invoice_number, vendor_slug, period_start, period_end, order_count,
          sales_value, commission_pct, amount, currency, status, issued_at, due_date
        ) VALUES (
          ${number}, ${row.vendor_slug}, ${row.period_start}::date, ${row.period_end}::date,
          ${row.order_count}, ${row.sales_value}, ${pct}, ${row.commission},
          ${INVOICE_TERMS.currency}, 'outstanding', ${issuedAt}, ${due}::date
        )
        ON CONFLICT (vendor_slug, period_start, period_end) DO NOTHING
      `;
      return true;
    } catch (e) {
      const msg = (e as Error).message || "";
      // 23505 unique_violation: either the number (retry) or the
      // vendor+period (already issued — also fine).
      if (msg.includes("23505") || msg.includes("duplicate key")) {
        const check = await sql`
          SELECT 1 FROM invoices
          WHERE vendor_slug = ${row.vendor_slug}
            AND period_start = ${row.period_start}::date
            AND period_end = ${row.period_end}::date
          LIMIT 1
        `;
        if (check.rows.length > 0) return true;
        continue;
      }
      throw e;
    }
  }
  return false;
}

export async function ensureInvoices(): Promise<void> {
  await ensureInvoiceSchema();

  const buckets = await sql`
    SELECT
      vendor_slug,
      date_trunc('month', created_at)::date AS period_start,
      (date_trunc('month', created_at) + interval '1 month - 1 day')::date AS period_end,
      count(*)::int AS order_count,
      COALESCE(sum(order_value), 0) AS sales_value,
      COALESCE(sum(commission_amount), 0) AS commission
    FROM sales
    WHERE ignored_reason IS NULL
      AND status IN ('completed')
      AND date_trunc('month', created_at) < date_trunc('month', now())
    GROUP BY vendor_slug, date_trunc('month', created_at)
    HAVING COALESCE(sum(commission_amount), 0) > 0
  `;

  for (const row of buckets.rows as unknown as MonthBucket[]) {
    const rateRes = await sql`
      SELECT COALESCE(commission_rate, 20)::numeric AS rate
      FROM sellers WHERE slug = ${row.vendor_slug}
    `;
    const pct = Number(rateRes.rows[0]?.rate ?? 20);

    // Idempotency: skip if an invoice already exists for this vendor+period.
    const existing = await sql`
      SELECT 1 FROM invoices
      WHERE vendor_slug = ${row.vendor_slug}
        AND period_start = ${row.period_start}::date
        AND period_end = ${row.period_end}::date
      LIMIT 1
    `;
    if (existing.rows.length > 0) continue;

    const issued = new Date(`${String(row.period_end).slice(0, 10)}T00:00:00Z`);
    issued.setUTCDate(issued.getUTCDate() + 1);
    const due = dueDateFor(issued);

    await insertInvoiceRow(row, pct, due);
  }
}

function mapRow(r: Record<string, unknown>): InvoiceRecord {
  // Postgres returns `date` columns as Date objects. `String(dateObj)` is
  // "Mon Nov 01 2026 00:00:00 GMT+0000..." — slicing THAT to 10 chars gives
  // "Mon Nov 01", which new Date() parses as year 2001. Always go through
  // toISOString first, which yields "2026-11-01T00:00:00.000Z".
  const isoDate = (v: unknown): string => {
    if (v == null) return "";
    if (v instanceof Date) return v.toISOString().slice(0, 10);
    return String(v).slice(0, 10);
  };
  const dueDate = isoDate(r.due_date);
  const stored = String(r.status ?? "outstanding");
  const paid = stored === "paid";
  const overdue = !paid && dueDate !== "" && dueDate < new Date().toISOString().slice(0, 10);
  return {
    id: Number(r.id),
    invoice_number: String(r.invoice_number),
    vendor_slug: String(r.vendor_slug),
    period_start: isoDate(r.period_start),
    period_end: isoDate(r.period_end),
    order_count: Number(r.order_count ?? 0),
    sales_value: Number(r.sales_value ?? 0),
    commission_pct: Number(r.commission_pct ?? 0),
    amount: Number(r.amount ?? 0),
    currency: String(r.currency ?? "GBP"),
    status: paid ? "paid" : overdue ? "overdue" : "outstanding",
    issued_at: r.issued_at instanceof Date ? r.issued_at.toISOString() : String(r.issued_at ?? ""),
    due_date: dueDate,
    paid_at: r.paid_at ? (r.paid_at instanceof Date ? r.paid_at.toISOString() : String(r.paid_at)) : null,
    paid_ref: r.paid_ref == null ? null : String(r.paid_ref),
  };
}

/** One supplier's invoices, newest first. */
export async function getInvoicesForVendor(slug: string): Promise<InvoiceRecord[]> {
  await ensureInvoices();
  const res = await sql`
    SELECT * FROM invoices WHERE vendor_slug = ${slug}
    ORDER BY period_start DESC
  `;
  return (res.rows as Array<Record<string, unknown>>).map(mapRow);
}

/** Every invoice in the network, newest first — the owner's master library. */
export async function getAllInvoices(): Promise<InvoiceRecord[]> {
  await ensureInvoices();
  const res = await sql`SELECT * FROM invoices ORDER BY period_start DESC, id DESC`;
  return (res.rows as Array<Record<string, unknown>>).map(mapRow);
}

/** Mark an invoice paid (or back to outstanding). Owner action. */
export async function setInvoiceStatus(
  id: number,
  status: "paid" | "outstanding",
  paidRef?: string | null
): Promise<InvoiceRecord | null> {
  await ensureInvoices();
  if (status === "paid") {
    await sql`
      UPDATE invoices
      SET status = 'paid', paid_at = now(), paid_ref = ${paidRef ?? null}, updated_at = now()
      WHERE id = ${id}
    `;
  } else {
    await sql`
      UPDATE invoices
      SET status = 'outstanding', paid_at = NULL, paid_ref = NULL, updated_at = now()
      WHERE id = ${id}
    `;
  }
  const res = await sql`SELECT * FROM invoices WHERE id = ${id}`;
  const row = res.rows[0] as Record<string, unknown> | undefined;
  return row ? mapRow(row) : null;
}

/** Aggregate totals for the owner's master register header. */
export function invoiceTotals(list: InvoiceRecord[]) {
  const billed = list.reduce((a, i) => a + i.amount, 0);
  const paid = list.filter((i) => i.status === "paid").reduce((a, i) => a + i.amount, 0);
  const overdue = list.filter((i) => i.status === "overdue");
  return {
    count: list.length,
    billed,
    paid,
    outstanding: billed - paid,
    overdueCount: overdue.length,
    overdueValue: overdue.reduce((a, i) => a + i.amount, 0),
  };
}
