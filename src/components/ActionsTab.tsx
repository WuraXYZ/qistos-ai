"use client";

import { useState } from "react";
import type { AgentAction, WorkspaceState } from "@/lib/types";
import { CheckCircle2, XCircle, ExternalLink, BookOpen } from "lucide-react";
import { useCurrency } from "./CurrencyProvider";

interface ActionsTabProps {
  state: WorkspaceState;
  onDecide: (actionId: string, decision: "approved" | "rejected") => Promise<void>;
  onSelectCase: (caseId: string) => void;
}

export function ActionsTab({ state, onDecide, onSelectCase }: ActionsTabProps) {
  const [filter, setFilter] = useState<"pending" | "decided" | "all">("pending");
  const [busyId, setBusyId] = useState<string | null>(null);
  const { fmt } = useCurrency();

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
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#101820]">Approvals</h1>
          <p className="mt-1 text-sm text-slate-500">
            Review every AI-proposed restructure, respite, or charity routing before anything reaches a customer.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 text-xs">
          {(["pending", "decided", "all"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`rounded-md px-3 py-1.5 font-medium capitalize transition ${
                filter === tab ? "bg-[#101820] text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab} {tab === "pending" ? `(${state.actions.filter((x) => x.status === "pending").length})` : ""}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-white p-12 text-center">
          <p className="text-sm font-medium text-slate-800">No items in this view</p>
          <p className="mt-1 text-xs text-slate-500">
            Simulate a debtor reply in Cases or submit a claim in API &amp; MCP to queue new proposals.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((a) => (
            <div key={a.id} className="rounded-xl border border-slate-200/80 bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div className="flex-1 min-w-[260px] space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-emerald-700">{a.id}</span>
                    <span>·</span>
                    <button
                      onClick={() => onSelectCase(a.caseId)}
                      className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-emerald-700"
                    >
                      {a.entityName} <ExternalLink className="h-3 w-3" />
                    </button>
                    <span>·</span>
                    <span>{a.contractType}</span>
                    <span>·</span>
                    <span className="font-mono text-slate-800 font-medium">{fmt(a.amountAtStakeQAR)}</span>
                  </div>

                  <h3 className="text-base font-semibold text-[#101820]">{a.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{a.signalSummary}</p>

                  <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700 border border-slate-100">
                    <BookOpen className="h-3.5 w-3.5 shrink-0 text-amber-700" />
                    <span>{a.fiqhReference}</span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 pt-1 md:grid-cols-2">
                    <div className="rounded-lg border border-slate-100 bg-slate-50/60 p-3 text-xs text-slate-600">
                      <div className="mb-1 text-[10px] font-medium uppercase tracking-wider text-slate-400">
                        English message
                      </div>
                      {a.messagePreviewEn}
                    </div>
                    <div
                      dir="rtl"
                      className="rounded-lg border border-slate-100 bg-slate-50/60 p-3 text-xs font-arabic text-slate-700"
                    >
                      <div className="mb-1 text-[10px] font-medium text-slate-400">
                        الرسالة بالعربية
                      </div>
                      {a.messagePreviewAr}
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col gap-2 min-w-[155px]">
                  {a.status === "pending" ? (
                    <>
                      <button
                        disabled={busyId === a.id}
                        onClick={() => handle(a, "approved")}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#101820] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#2dd4a7]" />
                        {busyId === a.id ? "Applying..." : "Approve & send"}
                      </button>
                      <button
                        disabled={busyId === a.id}
                        onClick={() => handle(a, "rejected")}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                      >
                        <XCircle className="h-4 w-4" /> Reject
                      </button>
                    </>
                  ) : (
                    <div
                      className={`rounded-lg border px-3 py-2 text-center text-xs font-medium ${
                        a.status === "approved"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                          : "border-slate-200 bg-slate-100 text-slate-600"
                      }`}
                    >
                      <div className="capitalize">{a.status}</div>
                      {a.decidedAt && <div className="mt-0.5 font-mono text-[10px] opacity-70">{a.decidedAt}</div>}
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
