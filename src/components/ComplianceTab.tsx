"use client";

import { useState } from "react";
import type { WorkspaceState } from "@/lib/types";
import { compareRecoveryModels } from "@/lib/shariah";
import { formatQAR } from "./ui";
import { Calculator, HeartHandshake, ShieldCheck, Ban } from "lucide-react";

export function ComplianceTab({ state }: { state: WorkspaceState }) {
  const [amount, setAmount] = useState(50000);
  const [months, setMonths] = useState(4);

  const comparison = compareRecoveryModels(amount, months, 24);

  return (
    <div className="space-y-6">
      {/* Zero-Riba vs Conventional Calculator */}
      <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <Calculator className="h-5 w-5 text-emerald-400" />
              Zero-Riba Restructuring vs. Conventional Compounding
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              Show QSTP judges the exact structural difference: Qistos locks the original Murabaha price, caps Ta&apos;widh at actual direct cost, and routes any deterrent Gharamah to charity.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-4 rounded-xl border border-white/5 bg-zinc-950/60 p-4">
            <div>
              <label className="flex justify-between text-xs text-zinc-300">
                <span>Overdue Principal (QAR)</span>
                <span className="font-mono font-semibold text-white">{formatQAR(amount)}</span>
              </label>
              <input
                type="range"
                min={10000}
                max={250000}
                step={5000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-500"
              />
            </div>

            <div>
              <label className="flex justify-between text-xs text-zinc-300">
                <span>Delay / Reschedule Period</span>
                <span className="font-mono font-semibold text-white">{months} months</span>
              </label>
              <input
                type="range"
                min={1}
                max={12}
                step={1}
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-500"
              />
            </div>

            <div className="rounded-lg border border-emerald-500/20 bg-emerald-950/20 p-3 text-[11px] text-emerald-200/90">
              Under <strong>AAOIFI SS No. 8 §5/6</strong>, financiers may reschedule overdue Murabaha installments without adding any compounding profit or interest.
            </div>
          </div>

          <div className="rounded-xl border border-rose-500/25 bg-rose-950/15 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-rose-300">
                <Ban className="h-4 w-4" /> Conventional Collection (24% APR)
              </div>
              <div className="mt-3 font-mono text-2xl font-semibold text-rose-100">
                {formatQAR(comparison.conventionalTotal)}
              </div>
              <p className="mt-1 text-xs text-rose-200/80">
                Includes <span className="font-mono font-semibold">{formatQAR(comparison.conventionalInterestPenalty)}</span> in compounding late-fee interest booked as lender revenue.
              </p>
            </div>
            <div className="mt-4 text-[11px] text-rose-300/70">
              Non-compliant with Shariah &amp; high reputational churn with SME clients.
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                <ShieldCheck className="h-4 w-4" /> Qistos Shariah-Compliant Model
              </div>
              <div className="mt-3 font-mono text-2xl font-semibold text-emerald-100">
                {formatQAR(comparison.qistosDebtorOwesBankQAR)}
              </div>
              <p className="mt-1 text-xs text-emerald-200/80">
                Locked principal + <span className="font-mono">{formatQAR(comparison.qistosTawidhActualCostQAR)}</span> actual direct cost (Ta&apos;widh).
              </p>
            </div>
            <div className="mt-4 space-y-1 text-[11px]">
              <div className="flex justify-between text-emerald-300">
                <span>Riba prevented:</span>
                <span className="font-mono font-semibold">{formatQAR(comparison.ribaPreventedQAR)}</span>
              </div>
              <div className="flex justify-between text-[#e6c47a]">
                <span>Gharamah → Charity (not bank profit):</span>
                <span className="font-mono font-semibold">{formatQAR(comparison.qistosGharamahCharityQAR)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charity Disbursement Ledger */}
      <div className="rounded-2xl border border-white/10 bg-zinc-900/60 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div>
            <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
              <HeartHandshake className="h-4 w-4 text-[#d9ae59]" />
              Ta&apos;widh vs. Gharamah Segregation &amp; Charity Ledger
            </h2>
            <p className="text-xs text-zinc-400">
              Audit-ready separation ensuring deterrent penalties never enter financier income statements.
            </p>
          </div>
          <div className="font-mono text-xs text-[#e6c47a]">
            Total segregated: {formatQAR(state.kpis.totalGharamahCharityQAR)}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/5 text-[11px] uppercase tracking-wider text-zinc-500">
                <th className="px-5 py-3 font-medium">Entry / Date</th>
                <th className="px-3 py-3 font-medium">Entity</th>
                <th className="px-3 py-3 font-medium text-right">Ta&apos;widh (Cost)</th>
                <th className="px-3 py-3 font-medium text-right">Gharamah (Charity)</th>
                <th className="px-3 py-3 font-medium">Beneficiary / Basis</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {state.charityLedger.map((entry) => (
                <tr key={entry.id} className="hover:bg-white/[0.02]">
                  <td className="px-5 py-3.5">
                    <div className="font-mono font-medium text-zinc-200">{entry.id}</div>
                    <div className="font-mono text-[10px] text-zinc-500">{entry.date}</div>
                  </td>
                  <td className="px-3 py-3.5">
                    <div className="text-zinc-100">{entry.entityName}</div>
                    <div className="font-mono text-[10px] text-zinc-500">{entry.contractRef}</div>
                  </td>
                  <td className="px-3 py-3.5 text-right font-mono text-zinc-200">
                    {formatQAR(entry.tawidhActualCostQAR)}
                  </td>
                  <td className="px-3 py-3.5 text-right font-mono font-semibold text-[#e6c47a]">
                    {formatQAR(entry.gharamahToCharityQAR)}
                  </td>
                  <td className="px-3 py-3.5">
                    <div className="text-zinc-200">{entry.beneficiary}</div>
                    <div className="text-[10px] text-zinc-500">{entry.fiqhRef}</div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        entry.status === "Disbursed"
                          ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                          : entry.status === "Escrowed"
                            ? "border-amber-500/30 bg-amber-500/15 text-amber-300"
                            : "border-indigo-500/30 bg-indigo-500/15 text-indigo-300"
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
