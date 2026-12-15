"use client";

// Owner's master invoice register.
//
// Every issued supplier invoice in one table: filter by status
// (outstanding / overdue / paid), search by invoice number or supplier, and
// mark an invoice paid or outstanding. Loading the tab re-runs the issue pass
// server-side (see /api/admin/invoices) so any month that has just elapsed
// appears without a cron.

import { useMemo, useState } from "react";
import type { InvoiceRecord } from "@/lib/invoices";
import { INVOICE_TERMS } from "@/lib/invoices";
import { downloadInvoicePdf } from "@/lib/invoice-pdf";

type Filter = "all" | "outstanding" | "overdue" | "paid";

export default function InvoiceRegister({
  initial,
  vendorNames,
}: {
  initial: InvoiceRecord[];
  vendorNames: Record<string, { name: string; email?: string }>;
}) {
  const [rows, setRows] = useState<InvoiceRecord[]>(initial);
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (filter !== "all" && r.status !== filter) return false;
      if (!needle) return true;
      const name = vendorNames[r.vendor_slug]?.name ?? r.vendor_slug;
      return (
        r.invoice_number.toLowerCase().includes(needle) ||
        r.vendor_slug.toLowerCase().includes(needle) ||
        name.toLowerCase().includes(needle)
      );
    });
  }, [rows, filter, q, vendorNames]);

  const totals = useMemo(() => {
    const billed = rows.reduce((a, i) => a + i.amount, 0);
    const paid = rows.filter((i) => i.status === "paid").reduce((a, i) => a + i.amount, 0);
    const overdue = rows.filter((i) => i.status === "overdue");
    return {
      count: rows.length,
      billed,
      paid,
      outstanding: billed - paid,
      overdueCount: overdue.length,
      overdueValue: overdue.reduce((a, i) => a + i.amount, 0),
    };
  }, [rows]);

  async function setStatus(inv: InvoiceRecord, status: "paid" | "outstanding") {
    setBusy(inv.id);
    try {
      const res = await fetch("/api/admin/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: inv.id, status }),
      });
      const data = await res.json();
      if (data?.ok && data.invoice) {
        setRows((prev) => prev.map((r) => (r.id === inv.id ? (data.invoice as InvoiceRecord) : r)));
      }
    } finally {
      setBusy(null);
    }
  }

  const badge = (s: string) =>
    s === "paid"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : s === "overdue"
        ? "bg-red-50 text-red-700 border-red-200"
        : "bg-amber-50 text-amber-700 border-amber-200";

  const chip = (f: Filter, label: string) => (
    <button
      key={f}
      onClick={() => setFilter(f)}
      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
        filter === f
          ? "bg-[#0f1b3d] text-white border-[#0f1b3d]"
          : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold mb-1">Invoice register</h1>
        <p className="text-sm text-gray-700">
          Every commission invoice issued to a supplier. Net {INVOICE_TERMS.netDays} days, bank
          transfer. Mark paid when the transfer lands.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="text-xs text-gray-600">Invoices</div>
          <div className="text-2xl font-bold">{totals.count}</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="text-xs text-gray-600">Total billed</div>
          <div className="text-2xl font-bold">£{totals.billed.toFixed(2)}</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="text-xs text-gray-600">Paid</div>
          <div className="text-2xl font-bold text-emerald-600">£{totals.paid.toFixed(2)}</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="text-xs text-gray-600">Outstanding</div>
          <div className={`text-2xl font-bold ${totals.overdueValue > 0 ? "text-red-600" : ""}`}>
            £{totals.outstanding.toFixed(2)}
          </div>
          {totals.overdueCount > 0 && (
            <div className="text-[11px] text-red-600 mt-0.5">
              {totals.overdueCount} overdue (£{totals.overdueValue.toFixed(2)})
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {chip("all", "All")}
        {chip("outstanding", "Outstanding")}
        {chip("overdue", "Overdue")}
        {chip("paid", "Paid")}
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search invoice no. or supplier…"
          className="ml-auto w-64 px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-900"
        />
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-600">
            {rows.length === 0
              ? "No invoices issued yet. The first invoice appears once a full calendar month of referred sales has completed."
              : "No invoices match this filter."}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-gray-200 text-left">
                <th className="py-2 px-4 font-semibold">Invoice</th>
                <th className="py-2 px-3 font-semibold">Supplier</th>
                <th className="py-2 px-3 font-semibold">Period</th>
                <th className="py-2 px-3 font-semibold">Issued</th>
                <th className="py-2 px-3 font-semibold">Due</th>
                <th className="py-2 px-3 font-semibold">Amount</th>
                <th className="py-2 px-3 font-semibold">Status</th>
                <th className="py-2 px-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv) => {
                const v = vendorNames[inv.vendor_slug];
                return (
                  <tr key={inv.id} className="border-b border-gray-100">
                    <td className="py-2 px-4 font-mono text-xs">{inv.invoice_number}</td>
                    <td className="py-2 px-3 text-xs font-semibold">{v?.name ?? inv.vendor_slug}</td>
                    <td className="py-2 px-3 text-xs">
                      {new Date(inv.period_start).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}
                    </td>
                    <td className="py-2 px-3 text-xs">{new Date(inv.issued_at).toLocaleDateString("en-GB")}</td>
                    <td className="py-2 px-3 text-xs">{new Date(inv.due_date).toLocaleDateString("en-GB")}</td>
                    <td className="py-2 px-3 font-semibold">£{inv.amount.toFixed(2)}</td>
                    <td className="py-2 px-3">
                      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border capitalize ${badge(inv.status)}`}>
                        {inv.status}
                      </span>
                    </td>
                    <td className="py-2 px-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() =>
                            downloadInvoicePdf(inv, {
                              vendorName: v?.name ?? inv.vendor_slug,
                              vendorEmail: v?.email,
                            })
                          }
                          className="text-xs px-2.5 py-1 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 font-semibold"
                        >
                          PDF
                        </button>
                        {inv.status === "paid" ? (
                          <button
                            disabled={busy === inv.id}
                            onClick={() => setStatus(inv, "outstanding")}
                            className="text-xs px-2.5 py-1 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 font-semibold disabled:opacity-50"
                          >
                            {busy === inv.id ? "…" : "Reopen"}
                          </button>
                        ) : (
                          <button
                            disabled={busy === inv.id}
                            onClick={() => setStatus(inv, "paid")}
                            className="text-xs px-2.5 py-1 rounded-lg bg-[#0f1b3d] text-white hover:opacity-90 font-semibold disabled:opacity-50"
                          >
                            {busy === inv.id ? "…" : "Mark paid"}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
