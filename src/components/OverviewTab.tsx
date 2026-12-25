"use client";

import type { WorkspaceState } from "@/lib/types";
import { initialsOf, StatusBadge } from "./ui";
import { ArrowRight, TrendingUp } from "lucide-react";
import { useCurrency } from "./CurrencyProvider";

interface OverviewTabProps {
  state: WorkspaceState;
  onSelectCase: (caseId: string) => void;
  onNavigateTab: (tab: "actions" | "cases" | "compliance" | "developers") => void;
  isWorkspace?: boolean;
}

const MONTHLY_DATA = [
  { label: "Dec", value: 312 },
  { label: "Jan", value: 325 },
  { label: "Feb", value: 318 },
  { label: "Mar", value: 342 },
  { label: "Apr", value: 356 },
  { label: "May", value: 368 },
  { label: "Jun", value: 351 },
  { label: "Jul", value: 348 },
  { label: "Aug", value: 382 },
  { label: "Sep", value: 398 },
  { label: "Oct", value: 412 },
  { label: "Nov", value: 438 },
];

export function OverviewTab({ state, onSelectCase, onNavigateTab, isWorkspace = false }: OverviewTabProps) {
  const { kpis, cases, actions } = state;
  const { currency, fmt, fmtCompact } = useCurrency();
  const pendingActions = actions.filter((a) => a.status === "pending");

  const min = 290;
  const max = 460;
  const w = 700;
  const h = 190;
  const pad = 16;
  const stepX = (w - pad * 2) / (MONTHLY_DATA.length - 1);
  const pts = MONTHLY_DATA.map((d, i) => ({
    x: pad + i * stepX,
    y: h - pad - ((d.value - min) / (max - min)) * (h - pad * 2),
  }));
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1].x.toFixed(1)},${h - pad} L${pts[0].x.toFixed(1)},${h - pad} Z`;
  const last = pts[pts.length - 1];

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#101820]">Overview</h1>
          <p className="mt-1 text-sm text-slate-500">
            Calm, Shariah-compliant receivables recovery across your active portfolio.
          </p>
        </div>
        <button
          onClick={() => onNavigateTab("actions")}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#101820] px-4 py-2 text-xs font-medium text-white transition hover:bg-slate-800"
        >
          Review {kpis.pendingApprovals} pending approvals <ArrowRight className="h-3.5 w-3.5 text-[#2dd4a7]" />
        </button>
      </div>

      {/* 4 Clean KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200/80 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Active overdue</div>
          <div className="mt-2 text-2xl font-semibold tracking-tight text-[#101820]">
            {fmt(kpis.totalOverdueQAR)}
          </div>
          <div className="mt-1 text-xs text-slate-500">0% compounding riba</div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Recovered this cycle</div>
          <div className="mt-2 text-2xl font-semibold tracking-tight text-[#101820]">
            {fmt(kpis.recoveredThisCycleQAR)}
          </div>
          <div className="mt-1 text-xs text-emerald-700 font-medium">
            {kpis.avgDsoReductionDays} days avg. DSO reduction
          </div>
        </div>

        <button
          onClick={() => onNavigateTab("actions")}
          className="rounded-xl border border-slate-200/80 bg-white p-5 text-left transition hover:border-slate-300"
        >
          <div className="text-xs font-medium text-slate-500">Awaiting approval</div>
          <div className="mt-2 text-2xl font-semibold tracking-tight text-[#101820]">
            {kpis.pendingApprovals}
          </div>
          <div className="mt-1 text-xs text-amber-700 font-medium">Human-gated actions →</div>
        </button>

        <button
          onClick={() => onNavigateTab("compliance")}
          className="rounded-xl border border-slate-200/80 bg-white p-5 text-left transition hover:border-slate-300"
        >
          <div className="text-xs font-medium text-slate-500">Gharamah → Charity</div>
          <div className="mt-2 text-2xl font-semibold tracking-tight text-[#101820]">
            {fmt(kpis.totalGharamahCharityQAR)}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Ta&apos;widh capped at {fmt(kpis.totalTawidhCostQAR)}
          </div>
        </button>
      </div>

      {/* Main Chart Card + Pending Decisions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {isWorkspace ? (
          <div className="lg:col-span-8 rounded-xl border border-slate-200/80 bg-white p-6">
            <h2 className="text-sm font-semibold text-[#101820]">Portfolio activity</h2>
            {cases.length === 0 ? (
              <>
                <p className="mt-2 text-sm text-slate-600">
                  Your organization workspace is ready. It starts empty and is separate from the public demo.
                </p>
                <button
                  onClick={() => onNavigateTab("developers")}
                  className="mt-4 rounded-lg bg-[#101820] px-4 py-2 text-xs font-medium text-white transition hover:bg-slate-800"
                >
                  Add a synthetic test receivable
                </button>
              </>
            ) : (
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {cases.length} organization-scoped case{cases.length === 1 ? "" : "s"} stored. Collection
                history will appear here when payment events are connected.
              </p>
            )}
          </div>
        ) : (
        <div className="lg:col-span-8 rounded-xl border border-slate-200/80 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-[#101820]">Collected per month ({currency})</h2>
              <p className="text-xs text-slate-500">Last 12 months · Principal only, zero riba penalties</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800">
              <TrendingUp className="h-3.5 w-3.5" /> +40% YoY
            </span>
          </div>

          <div className="relative mt-5">
            <svg viewBox={`0 0 ${w} ${h}`} className="h-[200px] w-full overflow-visible">
              <defs>
                <linearGradient id="ovArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0.25, 0.5, 0.75].map((f) => (
                <line
                  key={f}
                  x1={pad}
                  x2={w - pad}
                  y1={h * f}
                  y2={h * f}
                  stroke="#eef2f6"
                  strokeWidth="1"
                />
              ))}
              <path d={area} fill="url(#ovArea)" />
              <path d={line} fill="none" stroke="#101820" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={last.x} cy={last.y} r="5" fill="#10b981" stroke="#fff" strokeWidth="2.5" />
            </svg>
            <div className="absolute right-2 top-0 rounded-md bg-[#101820] px-2.5 py-1 text-[11px] font-medium text-white shadow">
              Nov · {fmtCompact(MONTHLY_DATA[MONTHLY_DATA.length - 1].value * 1_000)}
            </div>
            <div className="mt-2 flex justify-between px-3 text-[11px] text-slate-400">
              {MONTHLY_DATA.map((d) => (
                <span key={d.label}>{d.label}</span>
              ))}
            </div>
          </div>
        </div>
        )}

        <div className="lg:col-span-4 rounded-xl border border-slate-200/80 bg-white p-6 flex flex-col">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#101820]">Needs your decision</h2>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
              {pendingActions.length}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            No customer outreach sends before approval.
          </p>

          <div className="mt-4 flex-1 space-y-3">
            {pendingActions.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-200 p-6 text-center text-xs text-slate-500">
                All caught up. No pending actions.
              </div>
            ) : (
              pendingActions.slice(0, 3).map((a) => (
                <button
                  key={a.id}
                  onClick={() => onNavigateTab("actions")}
                  className="w-full rounded-lg border border-slate-200/80 bg-slate-50/50 p-3.5 text-left transition hover:border-slate-300 hover:bg-slate-50"
                >
                  <div className="text-xs font-medium text-[#101820] line-clamp-2">{a.title}</div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-500">
                    <span>{a.entityName}</span>
                    <span className="font-mono">{fmt(a.amountAtStakeQAR)}</span>
                  </div>
                </button>
              ))
            )}
          </div>

          <button
            onClick={() => onNavigateTab("actions")}
            className="mt-4 text-left text-xs font-semibold text-emerald-700 hover:text-emerald-900"
          >
            Open approval queue →
          </button>
        </div>
      </div>

      {/* Clean Portfolio Table */}
      <div className="rounded-xl border border-slate-200/80 bg-white overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="text-sm font-semibold text-[#101820]">Active cases</h2>
            <p className="text-xs text-slate-500">Click any row to inspect the bilingual WhatsApp dossier</p>
          </div>
          <button
            onClick={() => onNavigateTab("cases")}
            className="text-xs font-medium text-emerald-700 hover:text-emerald-900"
          >
            View all →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-medium text-slate-400">
                <th className="px-6 py-3">Customer</th>
                <th className="px-4 py-3">Contract</th>
                <th className="px-4 py-3 text-right">Overdue</th>
                <th className="px-4 py-3 text-right">Days</th>
                <th className="px-6 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {cases.map((c) => (
                <tr
                  key={c.id}
                  onClick={() => onSelectCase(c.id)}
                  className="cursor-pointer transition hover:bg-slate-50/80"
                >
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
                        {initialsOf(c.entityName)}
                      </span>
                      <div>
                        <div className="text-sm font-medium text-[#101820]">{c.entityName}</div>
                        <div className="text-xs text-slate-400">{c.city}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-600">
                    <div className="font-medium text-slate-700">{c.contractType}</div>
                    <div className="font-mono text-[11px] text-slate-400">{c.contractRef}</div>
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-sm font-medium text-[#101820]">
                    {fmt(c.overdueAmountQAR)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs text-slate-500">
                    {c.overdueDays}d
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <StatusBadge status={c.status} />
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
