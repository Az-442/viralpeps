"use client";

import { useEffect, useState } from "react";

type Coa = {
  compoundSlug: string;
  dosage: string;
  labTested: boolean;
  provider: string | null;
  coaUrl: string;
};

/**
 * Per-product COAs saved by a supplier from their seller dashboard.
 * The vendor page itself is force-static, so the list is fetched client-side
 * from /api/vendors/coas — renders nothing when there are none.
 */
export default function VendorCoaList({ vendorSlug }: { vendorSlug: string }) {
  const [coas, setCoas] = useState<Coa[]>([]);

  useEffect(() => {
    let alive = true;
    fetch(`/api/vendors/coas?vendor=${encodeURIComponent(vendorSlug)}`)
      .then((r) => r.json())
      .then((d) => {
        if (alive && d?.ok && Array.isArray(d.coas)) setCoas(d.coas);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [vendorSlug]);

  if (coas.length === 0) return null;

  return (
    <div className="max-w-[76rem] mx-auto px-4 pb-12">
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 md:p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-green-700 uppercase tracking-wider">
              CERTIFICATES OF ANALYSIS
            </span>
            <span className="text-xs text-slate-500">
              {coas.length} {coas.length === 1 ? "certificate" : "certificates"}
            </span>
          </div>
          <ul className="divide-y divide-slate-100">
            {coas.map((c) => (
              <li
                key={`${c.compoundSlug}__${c.dosage}`}
                className="flex items-center justify-between py-2.5"
              >
                <span className="text-sm text-slate-700">
                  <span className="font-semibold text-slate-900">{c.compoundSlug}</span>
                  {c.dosage ? ` · ${c.dosage}` : ""}
                  {c.labTested && (
                    <span className="ml-2 text-[11px] font-bold text-green-700 bg-green-100 rounded-full px-2 py-0.5">
                      LAB TESTED
                    </span>
                  )}
                </span>
                <a
                  href={c.coaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-blue-600 hover:text-blue-500 underline underline-offset-2"
                >
                  View COA →
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
