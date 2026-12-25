"use client";

import { useState } from "react";
import type { ContractType, WorkspaceState } from "@/lib/types";
import { Code2, Play, Terminal, CheckCircle2, Cpu } from "lucide-react";

interface DevelopersTabProps {
  onStateUpdate: (state: WorkspaceState) => void;
}

const MCP_PRESETS = [
  {
    name: "list_cases",
    label: "list_cases",
    payload: { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "list_cases", arguments: {} } },
  },
  {
    name: "propose_restructure",
    label: "propose_restructure",
    payload: {
      jsonrpc: "2.0",
      id: 2,
      method: "tools/call",
      params: { name: "propose_restructure", arguments: { overdueAmountQAR: 42500, months: 3 } },
    },
  },
  {
    name: "check_shariah_guardrails",
    label: "check_shariah_guardrails",
    payload: {
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "check_shariah_guardrails", arguments: { amountQAR: 60000, monthsDelayed: 4 } },
    },
  },
  {
    name: "tools/list",
    label: "tools/list",
    payload: { jsonrpc: "2.0", id: 4, method: "tools/list", params: {} },
  },
];

export function DevelopersTab({ onStateUpdate }: DevelopersTabProps) {
  const [entityName, setEntityName] = useState("Pearl Solar Trading WLL");
  const [entityNameAr, setEntityNameAr] = useState("اللؤلؤة لتجارة الطاقة الشمسية");
  const [contractType, setContractType] = useState<ContractType>("Murabaha");
  const [amount, setAmount] = useState(29500);
  const [overdueDays, setOverdueDays] = useState(11);
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const [apiResponse, setApiResponse] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  const [mcpOutput, setMcpOutput] = useState<string>("// Click any MCP tool preset to invoke POST /api/v1/mcp");
  const [mcpBusy, setMcpBusy] = useState(false);

  const submitClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/v1/claims", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entityName,
          entityNameAr,
          contractType,
          overdueAmountQAR: amount,
          overdueDays,
          preferredLang: lang,
        }),
      });
      const json = await res.json();
      if (json.state) {
        onStateUpdate(json.state);
      }
      setApiResponse(JSON.stringify({ status: res.status, shariahCheck: json.shariahCheck, caseId: json.case?.id, queuedAction: json.queuedAction?.id }, null, 2));
    } finally {
      setSubmitting(false);
    }
  };

  const runMcp = async (payload: object) => {
    setMcpBusy(true);
    try {
      const res = await fetch("/api/v1/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      setMcpOutput(JSON.stringify(json, null, 2));
    } finally {
      setMcpBusy(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Live Claims API Tester */}
      <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5 space-y-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
            <Code2 className="h-3 w-3" /> POST /api/v1/claims
          </div>
          <h2 className="mt-2 text-base font-semibold text-white">Claims API Ingestion Sandbox</h2>
          <p className="text-xs text-zinc-400">
            Mirrors Audun&apos;s ERP/invoicing Claims API. Submitting here ingests a live receivable into the dashboard and queues an approval-gated outreach action.
          </p>
        </div>

        <form onSubmit={submitClaim} className="space-y-3 text-xs">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-zinc-400">Entity Name (EN)</label>
              <input
                value={entityName}
                onChange={(e) => setEntityName(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 text-zinc-100 focus:border-emerald-500/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-zinc-400">Entity Name (AR)</label>
              <input
                dir="rtl"
                value={entityNameAr}
                onChange={(e) => setEntityNameAr(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 font-arabic text-zinc-100 focus:border-emerald-500/60 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="col-span-2">
              <label className="text-zinc-400">Contract Type</label>
              <select
                value={contractType}
                onChange={(e) => setContractType(e.target.value as ContractType)}
                className="mt-1 w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 text-zinc-100 focus:border-emerald-500/60 focus:outline-none"
              >
                <option value="Murabaha">Murabaha</option>
                <option value="Ijarah">Ijarah</option>
                <option value="Istisna'">Istisna&apos;</option>
                <option value="Halal B2B Trade">Halal B2B Trade</option>
              </select>
            </div>
            <div>
              <label className="text-zinc-400">Overdue (QAR)</label>
              <input
                type="number"
                min={100}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 font-mono text-zinc-100 focus:border-emerald-500/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-zinc-400">Days Past</label>
              <input
                type="number"
                min={0}
                value={overdueDays}
                onChange={(e) => setOverdueDays(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 font-mono text-zinc-100 focus:border-emerald-500/60 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2">
              <span className="text-zinc-400">Preferred Lang:</span>
              {(["ar", "en"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={`rounded-lg border px-2.5 py-1 uppercase ${
                    lang === l
                      ? "border-emerald-500/40 bg-emerald-500/20 text-emerald-200"
                      : "border-white/10 bg-zinc-950 text-zinc-400"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400 disabled:opacity-50"
            >
              <Play className="h-3.5 w-3.5" />
              {submitting ? "Ingesting..." : "Send Test Claim"}
            </button>
          </div>
        </form>

        {apiResponse && (
          <div className="rounded-xl border border-emerald-500/25 bg-zinc-950 p-3">
            <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" /> Live API Response (added to Portfolio &amp; Queue)
            </div>
            <pre className="overflow-x-auto font-mono text-[11px] text-zinc-200">{apiResponse}</pre>
          </div>
        )}
      </div>

      {/* Live MCP Server Console */}
      <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5 space-y-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#d9ae59]/30 bg-[#d9ae59]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#e6c47a]">
            <Cpu className="h-3 w-3" /> POST /api/v1/mcp (JSON-RPC 2.0)
          </div>
          <h2 className="mt-2 text-base font-semibold text-white">Qistos MCP Server Console</h2>
          <p className="text-xs text-zinc-400">
            Exposes safe back-office tools to AI assistants while keeping customer contact and fund segregation strictly behind human approval.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {MCP_PRESETS.map((p) => (
            <button
              key={p.name}
              disabled={mcpBusy}
              onClick={() => runMcp(p.payload)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-950 px-3 py-1.5 font-mono text-[11px] text-zinc-200 transition hover:border-[#d9ae59]/50 hover:text-[#f3dfb0] disabled:opacity-50"
            >
              <Terminal className="h-3 w-3 text-[#d9ae59]" /> {p.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-zinc-950 p-4">
          <div className="mb-2 flex items-center justify-between text-[10px] font-mono text-zinc-500">
            <span>JSON-RPC RESPONSE</span>
            <span>{mcpBusy ? "running..." : "200 OK"}</span>
          </div>
          <pre className="max-h-[300px] overflow-auto font-mono text-[11px] leading-relaxed text-emerald-200/90">
            {mcpOutput}
          </pre>
        </div>
      </div>
    </div>
  );
}
