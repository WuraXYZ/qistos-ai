"use client";

import { useState } from "react";
import Link from "next/link";
import type { WorkspaceState } from "@/lib/types";
import { OverviewTab } from "./OverviewTab";
import { ActionsTab } from "./ActionsTab";
import { CasesTab } from "./CasesTab";
import { ComplianceTab } from "./ComplianceTab";
import { DevelopersTab } from "./DevelopersTab";
import { CurrencyProvider, CurrencySelect } from "./CurrencyProvider";
import { OrganizationSwitcher, UserButton } from "@clerk/nextjs";
import {
  LayoutGrid,
  FolderOpen,
  CheckSquare,
  Scale,
  Terminal,
  ArrowLeft,
  Info,
} from "lucide-react";

type TabId = "overview" | "cases" | "actions" | "compliance" | "developers";

export function QistosApp({
  initialState,
  mode = "demo",
}: {
  initialState: WorkspaceState;
  mode?: "demo" | "workspace";
}) {
  return (
    <CurrencyProvider>
      <QistosDashboard initialState={initialState} mode={mode} />
    </CurrencyProvider>
  );
}

function QistosDashboard({
  initialState,
  mode,
}: {
  initialState: WorkspaceState;
  mode: "demo" | "workspace";
}) {
  const [state, setState] = useState<WorkspaceState>(initialState);
  const [tab, setTab] = useState<TabId>("overview");
  const demoWorkspaceName = "Al-Noor Finance";
  const apiBase = mode === "workspace" ? "/api/workspace" : "/api/v1";
  const [requestError, setRequestError] = useState<string | null>(null);
  const [selectedCaseId, setSelectedCaseId] = useState<string>(
    initialState.cases[0]?.id ?? "CASE-QA-1042"
  );

  const handleSelectCase = (caseId: string) => {
    setSelectedCaseId(caseId);
    setTab("cases");
  };

  const handleDecide = async (actionId: string, decision: "approved" | "rejected") => {
    try {
      const res = await fetch(`${apiBase}/actions/${actionId}/decide`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ decision }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Unable to save this decision.");
      if (json?.state) setState(json.state);
      setRequestError(null);
    } catch (error) {
      setRequestError(error instanceof Error ? error.message : "Unable to save this decision.");
    }
  };

  const handleSimulateReply = async (caseId: string, text: string, lang: "en" | "ar") => {
    try {
      const res = await fetch(`${apiBase}/cases/${caseId}/simulate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, lang }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Unable to save this simulated reply.");
      if (json?.state) setState(json.state);
      setRequestError(null);
      return true;
    } catch (error) {
      setRequestError(error instanceof Error ? error.message : "Unable to save this simulated reply.");
      return false;
    }
  };

  const navItems: Array<{ id: TabId; label: string; icon: typeof LayoutGrid; badge?: number }> = [
    { id: "overview", label: "Overview", icon: LayoutGrid },
    { id: "cases", label: "Cases", icon: FolderOpen, badge: state.cases.length },
    { id: "actions", label: "Approvals", icon: CheckSquare, badge: state.kpis.pendingApprovals || undefined },
    { id: "compliance", label: "Compliance", icon: Scale },
    { id: "developers", label: "API & MCP", icon: Terminal },
  ];

  return (
    <div className="flex min-h-screen bg-[#f7f9f8] text-[#101820]">
      {/* Slim Dark Icon Sidebar (Audun desktop shell) */}
      <aside className="sticky top-0 hidden h-screen w-16 shrink-0 flex-col items-center justify-between bg-[#101820] py-5 text-slate-400 md:flex">
        <div className="flex flex-col items-center gap-5">
          <Link
            href="/"
            title="Qistos Home"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 font-arabic text-base font-bold text-emerald-400 transition hover:bg-emerald-500/30"
          >
            ق
          </Link>

          <nav className="flex flex-col items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  title={item.label}
                  className={`relative rounded-xl p-2.5 transition ${
                    active ? "bg-white/15 text-white" : "hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" />
                  {item.id === "actions" && state.kpis.pendingApprovals > 0 && (
                    <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#2dd4a7]" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {mode === "workspace" ? (
          <div
            title="Qistos Workspace"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-semibold text-emerald-300"
          >
            W
          </div>
        ) : (
          <div
            title="Al-Noor Finance WLL — Signed in"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-xs font-semibold text-white"
          >
            H
          </div>
        )}
      </aside>

      {/* Main White Workspace */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Clean Light Header */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-white/90 px-5 py-3 backdrop-blur sm:px-8">
          <div className="flex items-center gap-1 overflow-x-auto">
            <Link
              href="/"
              className="mr-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#101820] font-arabic text-sm font-bold text-emerald-400 md:hidden"
            >
              ق
            </Link>
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-slate-100 text-[#101820]"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${active ? "text-emerald-700" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                  {typeof item.badge === "number" && item.badge > 0 && (
                    <span
                      className={`rounded px-1.5 py-0.2 text-[10px] font-semibold ${
                        item.id === "actions"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-200/70 text-slate-600"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <CurrencySelect />
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            >
              <ArrowLeft className="h-3 w-3" /> Back to site
            </Link>
            <div
              className={`items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-1 text-xs font-medium text-slate-700 ${
                mode === "workspace" ? "flex" : "hidden sm:flex"
              }`}
            >
              {mode === "workspace" ? (
                <>
                  <OrganizationSwitcher
                    hidePersonal
                    afterCreateOrganizationUrl="/workspace"
                    afterSelectOrganizationUrl="/workspace"
                  />
                  <UserButton />
                </>
              ) : (
                <>
                  <span>{demoWorkspaceName}</span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#101820] text-[10px] font-semibold text-white">
                    H
                  </span>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Tab Body */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8">
          {mode === "workspace" && (
            <aside
              aria-label="Pilot storage notice"
              className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-amber-950"
            >
              <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <p className="text-xs leading-5 sm:text-sm">
                <strong>Pilot storage.</strong> Workspace records are persistent and organization-isolated.
                Atlas Free has no dependable production backup; use synthetic test records only. Do not
                enter real debtor, customer, personal, or financial data until production storage,
                backups, and security controls are in place.
              </p>
            </aside>
          )}
          {requestError && (
            <p role="alert" className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              {requestError}
            </p>
          )}
          {tab === "overview" && (
            <OverviewTab
              state={state}
              onSelectCase={handleSelectCase}
              onNavigateTab={(t) => setTab(t)}
              isWorkspace={mode === "workspace"}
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
          {tab === "actions" && (
            <ActionsTab
              state={state}
              onDecide={handleDecide}
              onSelectCase={handleSelectCase}
            />
          )}
          {tab === "compliance" && <ComplianceTab state={state} />}
          {tab === "developers" && (
            <DevelopersTab
              onStateUpdate={setState}
              apiBase={apiBase}
              isWorkspace={mode === "workspace"}
            />
          )}
        </main>
      </div>
    </div>
  );
}
