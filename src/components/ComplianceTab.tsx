"use client";

import { useState } from "react";
import type { WorkspaceState } from "@/lib/types";
import { compareRecoveryModels } from "@/lib/shariah";
import { formatQAR } from "./ui";

export function ComplianceTab({ state }: { state: WorkspaceState }) {
  const [amount, setAmount] = useState(50000);
  const [months, setMonths] = useState(4);

  const comparison = compareRecoveryModels(amount, months, 24);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#101820]">Shariah compliance</h1>
        <p className="mt-1 text-sm text-slate-500">
          Compare zero-riba rescheduling against conventional compounding and audit every charity-routed penalty.
        </p>
      </div>

      {/* Calculator */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-6">
        <h2 className="text-sm font-semibold text-[#101820]">Zero-riba vs. conventional calculator</h2>
        <p className="mt-1 text-xs text-slate-500">
          Under AAOIFI SS No. 8 §5/6, rescheduling locks the original Murabaha price with zero compounding interest.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="space-y-5 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <div>
              <label className="flex justify-between text-xs text-slate-600">
                <span>Overdue principal</span>
                <span className="font-mono font-semibold text-[#101820]">{formatQAR(amount)}</span>
              </label>
              <input
                type="range"
                min={10000}
                max={250000}
                step={5000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-600"
              />
            </div>
            <div>
              <label className="flex justify-between text-xs text-slate-600">
                <span>Reschedule horizon</span>
                <span className="font-mono font-semibold text-[#101820]">{months} months</span>
              </label>
              <input
                type="range"
                min={1}
                max={12}
                step={1}
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-600"
              />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between">
            <div>
              <div className="text-xs font-medium text-rose-700">Conventional (24% APR compounding)</div>
              <div className="mt-2 font-mono text-2xl font-semibold text-[#101820]">
                {formatQAR(comparison.conventionalTotal)}
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Includes <strong className="text-rose-700">{formatQAR(comparison.conventionalInterestPenalty)}</strong> in compounding late-fee interest.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 flex flex-col justify-between">
            <div>
              <div className="text-xs font-medium text-emerald-800">Qistos (Shariah-compliant)</div>
              <div className="mt-2 font-mono text-2xl font-semibold text-[#101820]">
                {formatQAR(comparison.qistosDebtorOwesBankQAR)}
              </div>
              <p className="mt-1 text-xs text-emerald-900/80">
                Principal + <strong>{formatQAR(comparison.qistosTawidhActualCostQAR)}</strong> capped Ta&apos;widh direct cost.
              </p>
            </div>
            <div className="mt-3 pt-3 border-t border-emerald-200/70 flex justify-between text-xs text-emerald-900">
              <span>Gharamah → Charity</span>
              <span className="font-mono font-semibold">{formatQAR(comparison.qistosGharamahCharityQAR)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Charity Ledger */}
      <div className="rounded-xl border border-slate-200/80 bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="text-sm font-semibold text-[#101820]">Ta&apos;widh &amp; Gharamah charity ledger</h2>
            <p className="text-xs text-slate-500">Deterrent penalties are segregated and never booked as lender revenue.</p>
          </div>
          <span className="font-mono text-xs font-medium text-slate-700">
            Total segregated: {formatQAR(state.kpis.totalGharamahCharityQAR)}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-medium text-slate-400">
                <th className="px-6 py-3">Entry</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3 text-right">Ta&apos;widh (cost)</th>
                <th className="px-4 py-3 text-right">Gharamah (charity)</th>
                <th className="px-4 py-3">Beneficiary</th>
                <th className="px-6 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {state.charityLedger.map((entry) => (
                <tr key={entry.id} className="hover:bg-slate-50/70">
                  <td className="px-6 py-3.5">
                    <div className="font-mono text-xs font-medium text-[#101820]">{entry.id}</div>
                    <div className="font-mono text-[10px] text-slate-400">{entry.date}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="text-xs font-medium text-slate-800">{entry.entityName}</div>
                    <div className="font-mono text-[10px] text-slate-400">{entry.contractRef}</div>
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs text-slate-700">
                    {formatQAR(entry.tawidhActualCostQAR)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs font-semibold text-[#101820]">
                    {formatQAR(entry.gharamahToCharityQAR)}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-600">
                    <div>{entry.beneficiary}</div>
                    <div className="text-[10px] text-slate-400">{entry.fiqhRef}</div>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <span
                      className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                        entry.status === "Disbursed"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                          : entry.status === "Escrowed"
                            ? "border-amber-200 bg-amber-50 text-amber-800"
                            : "border-indigo-200 bg-indigo-50 text-indigo-800"
                      }`}
                    >
                      {entry.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
