"use client";

import type { WorkspaceState } from "@/lib/types";
import { formatQAR, StatusBadge } from "./ui";
import {
  ArrowRight,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  Wallet,
  AlertTriangle,
  Clock,
} from "lucide-react";

interface OverviewTabProps {
  state: WorkspaceState;
  onSelectCase: (caseId: string) => void;
  onNavigateTab: (tab: "actions" | "cases" | "compliance" | "developers" | "pitch") => void;
}

export function OverviewTab({ state, onSelectCase, onNavigateTab }: OverviewTabProps) {
  const { kpis, cases, actions } = state;
  const pendingActions = actions.filter((a) => a.status === "pending");

  const stageCounts = [
    {
      label: "Early Drift",
      count: cases.filter((c) => c.status === "early_drift" || c.status === "outreach_active").length,
      color: "bg-sky-500",
    },
    {
      label: "Approval Gate",
      count: cases.filter((c) => c.status === "awaiting_approval").length,
      color: "bg-amber-400",
    },
    {
      label: "Restructured",
      count: cases.filter((c) => c.status === "restructured").length,
      color: "bg-teal-400",
    },
    {
      label: "Inzar Respite",
      count: cases.filter((c) => c.status === "hardship_deferred").length,
      color: "bg-indigo-400",
    },
    {
      label: "Mumatil Review",
      count: cases.filter((c) => c.status === "escalated_mumatil").length,
      color: "bg-rose-400",
    },
    {
      label: "Resolved",
      count: cases.filter((c) => c.status === "resolved").length,
      color: "bg-emerald-400",
    },
  ];

  const totalStages = Math.max(1, cases.length);

  return (
    <div className="space-y-6">
      {/* Executive KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5 backdrop-blur">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Active Overdue Portfolio</span>
            <Wallet className="h-4 w-4 text-zinc-500" />
          </div>
          <div className="mt-2 text-2xl font-semibold tracking-tight text-white">
            {formatQAR(kpis.totalOverdueQAR)}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>0% compounding riba enforced</span>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-500/25 bg-emerald-950/20 p-5 backdrop-blur">
          <div className="flex items-center justify-between text-xs text-emerald-200/80">
            <span>Recovered This Cycle</span>
            <TrendingDown className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl font-semibold tracking-tight text-emerald-100">
            {formatQAR(kpis.recoveredThisCycleQAR)}
          </div>
          <div className="mt-1 text-xs text-emerald-300/80">
            Avg. DSO reduction: <span className="font-semibold text-emerald-200">{kpis.avgDsoReductionDays} days</span>
          </div>
        </div>

        <button
          onClick={() => onNavigateTab("actions")}
          className="group rounded-2xl border border-amber-500/25 bg-amber-950/15 p-5 text-left transition hover:border-amber-400/50 hover:bg-amber-950/25"
        >
          <div className="flex items-center justify-between text-xs text-amber-200/80">
            <span>Human Approval Queue</span>
            <Sparkles className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-semibold tracking-tight text-amber-100">
              {kpis.pendingApprovals}
            </span>
            <span className="text-xs text-amber-300/80">gated actions</span>
          </div>
          <div className="mt-1 inline-flex items-center gap-1 text-xs text-amber-300 group-hover:underline">
            Review before outreach <ArrowRight className="h-3 w-3" />
          </div>
        </button>

        <button
          onClick={() => onNavigateTab("compliance")}
          className="group rounded-2xl border border-white/10 bg-zinc-900/60 p-5 text-left transition hover:border-white/20"
        >
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Gharamah → Charity</span>
            <HeartHandshake className="h-4 w-4 text-[#d9ae59]" />
          </div>
          <div className="mt-2 text-2xl font-semibold tracking-tight text-[#f3dfb0]">
            {formatQAR(kpis.totalGharamahCharityQAR)}
          </div>
          <div className="mt-1 text-xs text-zinc-400">
            Ta&apos;widh actual cost capped at {formatQAR(kpis.totalTawidhCostQAR)}
          </div>
        </button>
      </div>

      {/* Signal-to-Resolution Pipeline */}
      <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-white">Recovery &amp; Shariah Signal Pipeline</h2>
            <p className="text-xs text-zinc-400">
              Ingest ledger drift → Bilingual WhatsApp outreach → Human sign-off gate → Zero-riba resolution
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-indigo-400" />
              {kpis.hardshipProtectedCount} Inzar Protected
            </span>
            <span className="inline-flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
              {kpis.mumatilEscalatedCount} Mumatil Flagged
            </span>
          </div>
        </div>

        <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-zinc-800/80">
          {stageCounts.map((s) =>
            s.count > 0 ? (
              <div
                key={s.label}
                style={{ width: `${(s.count / totalStages) * 100}%` }}
                className={`${s.color} transition-all duration-500`}
                title={`${s.label}: ${s.count}`}
              />
            ) : null
          )}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {stageCounts.map((s) => (
            <div key={s.label} className="flex items-center gap-2 text-xs">
              <span className={`h-2.5 w-2.5 rounded-full ${s.color}`} />
              <span className="text-zinc-400">{s.label}</span>
              <span className="ml-auto font-mono font-semibold text-zinc-200">{s.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Two-column layout: Portfolio snapshot + Pending Approval preview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div>
              <h2 className="text-sm font-semibold text-white">Murabaha &amp; Trade Receivables Portfolio</h2>
              <p className="text-xs text-zinc-400">Doha &amp; WANA SME accounts synced from core ledger</p>
            </div>
            <button
              onClick={() => onNavigateTab("cases")}
              className="text-xs font-medium text-emerald-400 hover:text-emerald-300"
            >
              Open Dossiers →
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/5 text-[11px] uppercase tracking-wider text-zinc-500">
                  <th className="px-5 py-3 font-medium">Entity</th>
                  <th className="px-3 py-3 font-medium">Contract</th>
                  <th className="px-3 py-3 font-medium text-right">Overdue</th>
                  <th className="px-3 py-3 font-medium text-right">Days</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {cases.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => onSelectCase(c.id)}
                    className="cursor-pointer transition hover:bg-white/[0.03]"
                  >
                    <td className="px-5 py-3.5">
                      <div className="font-medium text-zinc-100">{c.entityName}</div>
                      <div className="font-arabic text-[11px] text-zinc-500">{c.entityNameAr}</div>
                    </td>
                    <td className="px-3 py-3.5">
                      <span className="font-mono text-[11px] text-zinc-300">{c.contractType}</span>
                      <div className="font-mono text-[10px] text-zinc-500">{c.contractRef}</div>
                    </td>
                    <td className="px-3 py-3.5 text-right font-mono font-medium text-zinc-100">
                      {formatQAR(c.overdueAmountQAR)}
                    </td>
                    <td className="px-3 py-3.5 text-right font-mono text-zinc-400">{c.overdueDays}d</td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={c.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 flex flex-col">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Next Gated Decisions</h2>
            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-300">
              {pendingActions.length} pending
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-400">
            Zero customer contact or charity routing occurs without explicit officer approval.
          </p>

          <div className="mt-4 flex-1 space-y-3">
            {pendingActions.length === 0 ? (
              <div className="flex h-36 flex-col items-center justify-center rounded-xl border border-dashed border-white/10 text-center text-xs text-zinc-400">
                <ShieldCheck className="mb-2 h-6 w-6 text-emerald-400" />
                All agent proposals have been reviewed.
              </div>
            ) : (
              pendingActions.slice(0, 3).map((a) => (
                <div
                  key={a.id}
                  className="rounded-xl border border-white/10 bg-zinc-950/60 p-3.5 transition hover:border-amber-500/40"
                >
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span className="font-mono text-emerald-400">{a.id}</span>
                    <span>{a.confidence}% conf.</span>
                  </div>
                  <div className="mt-1 text-xs font-medium text-zinc-100">{a.title}</div>
                  <div className="mt-1 text-[11px] text-zinc-400">{a.entityName}</div>
                  <div className="mt-2 truncate font-mono text-[10px] text-[#d9ae59]">{a.fiqhReference}</div>
                </div>
              ))
            )}
          </div>

          <button
            onClick={() => onNavigateTab("actions")}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500/90 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400"
          >
            Open Approval Queue <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
