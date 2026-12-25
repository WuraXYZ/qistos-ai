"use client";

import { useState } from "react";
import type { AgentAction, WorkspaceState } from "@/lib/types";
import { formatQAR } from "./ui";
import {
  CheckCircle2,
  XCircle,
  ShieldAlert,
  BookOpen,
  MessageSquare,
  Sparkles,
  ExternalLink,
} from "lucide-react";

interface ActionsTabProps {
  state: WorkspaceState;
  onDecide: (actionId: string, decision: "approved" | "rejected") => Promise<void>;
  onSelectCase: (caseId: string) => void;
}

export function ActionsTab({ state, onDecide, onSelectCase }: ActionsTabProps) {
  const [filter, setFilter] = useState<"pending" | "decided" | "all">("pending");
  const [busyId, setBusyId] = useState<string | null>(null);

  const list = state.actions.filter((a) => {
    if (filter === "pending") return a.status === "pending";
    if (filter === "decided") return a.status !== "pending";
    return true;
  });

  const handle = async (a: AgentAction, decision: "approved" | "rejected") => {
    setBusyId(a.id);
    try {
      await onDecide(a.id, decision);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">Qistos Agent Approval Queue</h2>
          <p className="text-xs text-zinc-400">
            Audun-style signal-to-action gating: every restructuring offer, Inzar respite, or Mumatil escalation requires explicit human sign-off.
          </p>
        </div>
        <div className="inline-flex rounded-xl border border-white/10 bg-zinc-900/70 p-1 text-xs">
          {(["pending", "decided", "all"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-3 py-1.5 font-medium capitalize transition ${
                filter === tab ? "bg-emerald-500 text-zinc-950" : "text-zinc-400 hover:text-white"
              }`}
            >
              {tab} {tab === "pending" ? `(${state.actions.filter((x) => x.status === "pending").length})` : ""}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/10 bg-zinc-900/40 p-12 text-center">
          <Sparkles className="mx-auto h-7 w-7 text-emerald-400" />
          <p className="mt-3 text-sm font-medium text-zinc-200">No actions in this view</p>
          <p className="mt-1 text-xs text-zinc-500">
            Simulate a debtor reply in the Cases tab or ingest a new claim via API &amp; MCP to generate gated proposals.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((a) => (
            <div
              key={a.id}
              className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5 transition hover:border-white/20"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="font-mono font-semibold text-emerald-400">{a.id}</span>
                    <span className="text-zinc-600">•</span>
                    <button
                      onClick={() => onSelectCase(a.caseId)}
                      className="inline-flex items-center gap-1 font-medium text-zinc-300 hover:text-emerald-300"
                    >
                      {a.entityName} ({a.caseId}) <ExternalLink className="h-3 w-3" />
                    </button>
                    <span className="rounded-full border border-white/10 bg-zinc-800 px-2 py-0.5 text-zinc-300">
                      {a.contractType}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 font-medium ${
                        a.blastRadius === "High"
                          ? "border-rose-500/30 bg-rose-500/15 text-rose-300"
                          : a.blastRadius === "Medium"
                            ? "border-amber-500/30 bg-amber-500/15 text-amber-300"
                            : "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                      }`}
                    >
                      {a.blastRadius} Blast Radius
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-white">{a.title}</h3>
                  <p className="text-xs leading-relaxed text-zinc-300">{a.signalSummary}</p>

                  <div className="mt-3 rounded-xl border border-white/5 bg-zinc-950/60 p-3 text-xs">
                    <div className="flex items-center gap-1.5 font-medium text-emerald-300">
                      <ShieldAlert className="h-3.5 w-3.5" />
                      Proposed Mitigation
                    </div>
                    <p className="mt-1 text-zinc-300">{a.proposedMitigation}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-[#d9ae59]">
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="h-3 w-3" /> {a.fiqhReference}
                      </span>
                      <span className="text-zinc-500">Confidence: {a.confidence}%</span>
                      <span className="font-mono text-zinc-300">{formatQAR(a.amountAtStakeQAR)}</span>
                    </div>
                  </div>

                  {/* Bilingual preview */}
                  <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-2">
                    <div className="rounded-xl border border-white/5 bg-zinc-950/40 p-3 text-[11px]">
                      <div className="mb-1 flex items-center gap-1 text-zinc-500">
                        <MessageSquare className="h-3 w-3" /> English Outreach Preview
                      </div>
                      <p className="text-zinc-300">{a.messagePreviewEn}</p>
                    </div>
                    <div dir="rtl" className="rounded-xl border border-white/5 bg-zinc-950/40 p-3 text-[11px] font-arabic">
                      <div className="mb-1 flex items-center gap-1 text-zinc-500">
                        <MessageSquare className="h-3 w-3" /> معاينة الرسالة بالعربية
                      </div>
                      <p className="text-zinc-200 leading-relaxed">{a.messagePreviewAr}</p>
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex shrink-0 flex-col gap-2 min-w-[160px]">
                  {a.status === "pending" ? (
                    <>
                      <button
                        disabled={busyId === a.id}
                        onClick={() => handle(a, "approved")}
                        className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400 disabled:opacity-50"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        {busyId === a.id ? "Applying..." : "Approve & Send"}
                      </button>
                      <button
                        disabled={busyId === a.id}
                        onClick={() => handle(a, "rejected")}
                        className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-zinc-800/80 px-4 py-2.5 text-xs font-medium text-zinc-200 transition hover:border-rose-500/40 hover:bg-rose-950/30 hover:text-rose-200 disabled:opacity-50"
                      >
                        <XCircle className="h-4 w-4" />
                        Reject
                      </button>
                    </>
                  ) : (
                    <div
                      className={`rounded-xl border px-3 py-2 text-center text-xs font-medium ${
                        a.status === "approved"
                          ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                          : "border-rose-500/30 bg-rose-500/15 text-rose-300"
                      }`}
                    >
                      <div className="capitalize">{a.status}</div>
                      {a.decidedBy && <div className="mt-0.5 text-[10px] opacity-80">{a.decidedBy}</div>}
                      {a.decidedAt && <div className="font-mono text-[10px] opacity-60">{a.decidedAt}</div>}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
