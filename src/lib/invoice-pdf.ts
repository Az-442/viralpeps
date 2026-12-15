// Invoice PDF — a deterministic rendering of a stored InvoiceRecord.
//
// The invoice number is the immutable artefact; this function turns it into a
// printable document. Runs in the browser (the seller downloads their own
// copy, the owner downloads from the register). jsPDF is already a dependency.
//
// Layout mirrors the signed Verified Package agreement: navy header band,
// grey rules, one clean table, terms at the foot.

import { jsPDF } from "jspdf";
import type { InvoiceRecord } from "./invoices";
import { INVOICE_TERMS } from "./invoices";

export interface InvoicePdfMeta {
  /** Supplier / payee company name as it should appear on the invoice. */
  vendorName: string;
  /** Supplier's contact email, printed under the company name. */
  vendorEmail?: string;
}

function money(n: number, currency = "GBP"): string {
  return `${currency === "GBP" ? "£" : currency + " "}${n.toFixed(2)}`;
}

function fmtDate(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function monthLabel(start: string, end: string): string {
  const a = new Date(start);
  const b = new Date(end);
  if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) return `${start} – ${end}`;
  const fmt = (d: Date) =>
    d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  return `${fmt(a)} – ${fmt(b)}`;
}

export function buildInvoicePdf(inv: InvoiceRecord, meta: InvoicePdfMeta): Blob {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = 210;
  const M = 18;
  const navy: [number, number, number] = [11, 26, 46];
  const blue: [number, number, number] = [37, 99, 235];
  const grey: [number, number, number] = [100, 116, 139];
  const ink: [number, number, number] = [15, 23, 42];

  // ── Header band ────────────────────────────────────────────────────────
  doc.setFillColor(...navy);
  doc.rect(0, 0, W, 34, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("ViralPeps", M, 16);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(200, 215, 235);
  doc.text("Commission invoice", M, 22);
  doc.text("viralpeps.co.uk", M, 26.5);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.setTextColor(255, 255, 255);
  doc.text("INVOICE", W - M, 16, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(200, 215, 235);
  doc.text(inv.invoice_number, W - M, 22, { align: "right" });

  // ── Parties ────────────────────────────────────────────────────────────
  let y = 48;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...grey);
  doc.text("FROM", M, y);
  doc.text("BILL TO", 110, y);
  y += 5;

  doc.setFontSize(10);
  doc.setTextColor(...ink);
  doc.setFont("helvetica", "bold");
  doc.text("ViralPeps", M, y);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...grey);
  doc.text("viralpeps.co.uk", M, y + 5);
  doc.text("info@viralpeps.co.uk", M, y + 10);

  doc.setFontSize(10);
  doc.setTextColor(...ink);
  doc.setFont("helvetica", "bold");
  doc.text(meta.vendorName || inv.vendor_slug, 110, y);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...grey);
  if (meta.vendorEmail) doc.text(meta.vendorEmail, 110, y + 5);
  doc.text(`Supplier ref: ${inv.vendor_slug}`, 110, y + (meta.vendorEmail ? 10 : 5));

  // ── Meta strip ─────────────────────────────────────────────────────────
  y += 24;
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.line(M, y, W - M, y);
  y += 7;

  const metaCells: [string, string][] = [
    ["Invoice date", fmtDate(inv.issued_at)],
    ["Payment due", fmtDate(inv.due_date)],
    ["Period", monthLabel(inv.period_start, inv.period_end)],
    ["Terms", `Net ${INVOICE_TERMS.netDays} days`],
  ];
  const colW = (W - M * 2) / metaCells.length;
  metaCells.forEach(([label, value], i) => {
    const x = M + i * colW;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...grey);
    doc.text(label.toUpperCase(), x, y);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...ink);
    doc.text(value, x, y + 5.5);
  });

  // ── Line items table ───────────────────────────────────────────────────
  y += 20;
  doc.setFillColor(241, 245, 252);
  doc.rect(M, y, W - M * 2, 9, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...navy);
  doc.text("DESCRIPTION", M + 3, y + 6);
  doc.text("ORDERS", 130, y + 6, { align: "right" });
  doc.text("SALES VALUE", 160, y + 6, { align: "right" });
  doc.text("COMMISSION", W - M - 3, y + 6, { align: "right" });

  y += 9;
  doc.setDrawColor(226, 232, 240);
  doc.line(M, y, W - M, y);
  y += 7;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...ink);
  doc.text(
    `Affiliate commission — referred sales, ${monthLabel(inv.period_start, inv.period_end)}`,
    M + 3,
    y
  );
  doc.text(String(inv.order_count), 130, y, { align: "right" });
  doc.text(money(inv.sales_value, inv.currency), 160, y, { align: "right" });
  doc.text(money(inv.amount, inv.currency), W - M - 3, y, { align: "right" });

  y += 4;
  doc.setFontSize(7.5);
  doc.setTextColor(...grey);
  doc.text(`Commission rate: ${inv.commission_pct}% of order value (VAT-inclusive, excluding shipping)`, M + 3, y);

  // ── Total ──────────────────────────────────────────────────────────────
  y += 8;
  doc.setDrawColor(226, 232, 240);
  doc.line(M, y, W - M, y);
  y += 8;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...ink);
  doc.text("Total payable", 130, y);
  doc.setFontSize(14);
  doc.setTextColor(...navy);
  doc.text(money(inv.amount, inv.currency), W - M - 3, y, { align: "right" });

  // status stamp
  if (inv.status === "paid") {
    doc.setFontSize(9);
    doc.setTextColor(22, 163, 74);
    doc.text(`PAID ${inv.paid_at ? fmtDate(inv.paid_at.slice(0, 10)) : ""}`.trim(), M + 3, y);
  } else if (inv.status === "overdue") {
    doc.setFontSize(9);
    doc.setTextColor(220, 38, 38);
    doc.text("OVERDUE", M + 3, y);
  }

  // ── Payment terms ──────────────────────────────────────────────────────
  y += 22;
  doc.setFillColor(248, 250, 252);
  doc.rect(M, y, W - M * 2, 50, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...navy);
  doc.text("Payment terms", M + 4, y + 7);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...ink);
  doc.text(
    `Payment is due within ${INVOICE_TERMS.netDays} days of the invoice date — no later than ${fmtDate(inv.due_date)}.`,
    M + 4,
    y + 14
  );
  doc.text(
    "Payment method: bank transfer only. Quote the invoice number as the payment reference.",
    M + 4,
    y + 20
  );

  // ── Bank details (PLACEHOLDER — replace with the live account) ─────────
  doc.setDrawColor(226, 232, 240);
  doc.line(M + 4, y + 25, W - M - 4, y + 25);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...navy);
  doc.text("Bank details", M + 4, y + 31);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...ink);
  doc.text("Account name: [PLACEHOLDER]", M + 4, y + 37);
  doc.text("Sort code: [PLACEHOLDER]", 105, y + 37);
  doc.text("Account number: [PLACEHOLDER]", M + 4, y + 43);
  doc.text("IBAN: [PLACEHOLDER]", 105, y + 43);

  y += 56;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...grey);
  doc.text(
    "Where payment is not received by the due date the invoice becomes overdue and the supplier's TrustScore verification points may be suspended.",
    M + 4,
    y,
    { maxWidth: W - M * 2 - 8 }
  );

  // ── Footer ─────────────────────────────────────────────────────────────
  doc.setFontSize(7.5);
  doc.setTextColor(...grey);
  doc.text(
    `ViralPeps · ${inv.invoice_number} · Invoice for commission earned, not for any TrustScore, rating or numerical value.`,
    M,
    285
  );
  void blue;

  return doc.output("blob");
}

/** Trigger a browser download of the rendered invoice. */
export function downloadInvoicePdf(inv: InvoiceRecord, meta: InvoicePdfMeta): void {
  const blob = buildInvoicePdf(inv, meta);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${inv.invoice_number}.pdf`;
  a.click();
  URL.revokeObjectURL(url);
}
