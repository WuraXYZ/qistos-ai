"use client";

import { useState } from "react";
import Link from "next/link";
import type { WorkspaceState } from "@/lib/types";
import { OverviewTab } from "./OverviewTab";
import { ActionsTab } from "./ActionsTab";
import { CasesTab } from "./CasesTab";
import { ComplianceTab } from "./ComplianceTab";
import { DevelopersTab } from "./DevelopersTab";
import { PitchTab } from "./PitchTab";
import {
  LayoutDashboard,
  CheckSquare,
  MessageSquareText,
  Scale,
  Terminal,
  Rocket,
  ShieldCheck,
} from "lucide-react";

type TabId = "overview" | "actions" | "cases" | "compliance" | "developers" | "pitch";

export function QistosApp({ initialState }: { initialState: WorkspaceState }) {
  const [state, setState] = useState<WorkspaceState>(initialState);
  const [tab, setTab] = useState<TabId>("overview");
  const [selectedCaseId, setSelectedCaseId] = useState<string>(
    initialState.cases[0]?.id ?? "CASE-QA-1042"
  );

  const handleSelectCase = (caseId: string) => {
    setSelectedCaseId(caseId);
    setTab("cases");
  };

  const handleDecide = async (actionId: string, decision: "approved" | "rejected") => {
    const res = await fetch(`/api/v1/actions/${actionId}/decide`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ decision }),
    });
    const json = await res.json();
    if (json?.state) {
      setState(json.state);
    }
  };

  const handleSimulateReply = async (caseId: string, text: string, lang: "en" | "ar") => {
    const res = await fetch(`/api/v1/cases/${caseId}/simulate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, lang }),
    });
    const json = await res.json();
    if (json?.state) {
      setState(json.state);
    }
  };

  const navItems: Array<{ id: TabId; label: string; icon: typeof LayoutDashboard; badge?: number }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "actions", label: "Approval Queue", icon: CheckSquare, badge: state.kpis.pendingApprovals },
    { id: "cases", label: "Cases & WhatsApp", icon: MessageSquareText },
    { id: "compliance", label: "Shariah Ledger", icon: Scale },
    { id: "developers", label: "API & MCP", icon: Terminal },
    { id: "pitch", label: "QSTP Brief", icon: Rocket },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#090d0c] text-zinc-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#090d0c]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-zinc-950 font-bold text-lg shadow-lg shadow-emerald-500/20"
              title="Back to Qistos home"
            >
              Q
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <Link href="/" className="text-base font-semibold tracking-tight text-white hover:text-emerald-300 transition">
                  Qistos
                </Link>
                <span className="hidden rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300 sm:inline-flex">
                  Interactive Sandbox
                </span>
              </div>
              <p className="text-[11px] text-zinc-400">
                Shariah-Compliant Receivables &amp; Restructuring Console
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-lg border border-white/10 bg-zinc-900/80 px-2.5 py-1 text-[11px] text-zinc-300 hover:border-emerald-500/40 hover:text-white transition"
            >
              ← Back to Site
            </Link>
            <div className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-zinc-900/80 px-3 py-1 text-[11px] text-zinc-300 md:flex">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>AAOIFI SS No. 3 &amp; 8 Guardrails</span>
              <span className="ml-1 h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="font-mono text-[11px] text-zinc-500">
              Doha · QAR
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav className="flex gap-1 overflow-x-auto pb-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                    active
                      ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                      : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200 border border-transparent"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                  {typeof item.badge === "number" && item.badge > 0 && (
                    <span className="ml-0.5 rounded-full bg-amber-400 px-1.5 py-0.2 font-mono text-[10px] font-bold text-zinc-950">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {tab === "overview" && (
          <OverviewTab
            state={state}
            onSelectCase={handleSelectCase}
            onNavigateTab={(t) => setTab(t)}
          />
        )}
        {tab === "actions" && (
          <ActionsTab
            state={state}
            onDecide={handleDecide}
            onSelectCase={handleSelectCase}
          />
        )}
        {tab === "cases" && (
          <CasesTab
            state={state}
            selectedCaseId={selectedCaseId}
            onSelectCase={setSelectedCaseId}
            onSimulateReply={handleSimulateReply}
            onJumpToActions={() => setTab("actions")}
          />
        )}
        {tab === "compliance" && <ComplianceTab state={state} />}
        {tab === "developers" && <DevelopersTab onStateUpdate={setState} />}
        {tab === "pitch" && <PitchTab />}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 text-[11px] text-zinc-500 sm:px-6">
          <span>Qistos AI (قسط) — Demo environment with synthetic Qatari SME receivables data.</span>
          <span>0% Compounding Riba · Human-in-the-Loop Gated · API + MCP Ready</span>
        </div>
      </footer>
    </div>
  );
}
