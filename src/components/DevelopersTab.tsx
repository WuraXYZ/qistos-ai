"use client";

import { useState } from "react";
import type { ContractType, WorkspaceState } from "@/lib/types";
import { Play, Terminal, CheckCircle2, CircleAlert } from "lucide-react";

interface DevelopersTabProps {
  onStateUpdate: (state: WorkspaceState) => void;
  apiBase?: string;
  isWorkspace?: boolean;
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

export function DevelopersTab({
  onStateUpdate,
  apiBase = "/api/v1",
  isWorkspace = false,
}: DevelopersTabProps) {
  const [entityName, setEntityName] = useState(isWorkspace ? "" : "Pearl Solar Trading WLL");
  const [entityNameAr, setEntityNameAr] = useState(isWorkspace ? "" : "اللؤلؤة لتجارة الطاقة الشمسية");
  const [contractType, setContractType] = useState<ContractType>("Murabaha");
  const [amount, setAmount] = useState(isWorkspace ? 0 : 29500);
  const [overdueDays, setOverdueDays] = useState(isWorkspace ? 0 : 11);
  const [lang, setLang] = useState<"ar" | "en">(isWorkspace ? "en" : "ar");
  const [apiResponse, setApiResponse] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  const [mcpOutput, setMcpOutput] = useState<string>("// Select an MCP tool above to call POST /api/v1/mcp");
  const [mcpBusy, setMcpBusy] = useState(false);
  const apiRequestFailed = apiResponse.includes('"error"');

  const submitClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch(`${apiBase}/claims`, {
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
      if (!res.ok) throw new Error(json.error || "Unable to submit this claim.");
      if (json.state) onStateUpdate(json.state);
      setApiResponse(
        JSON.stringify(
          { status: res.status, shariahCheck: json.shariahCheck, caseId: json.case?.id, queuedAction: json.queuedAction?.id },
          null,
          2
        )
      );
      if (isWorkspace) {
        setEntityName("");
        setEntityNameAr("");
        setAmount(0);
        setOverdueDays(0);
      }
    } catch (error) {
      setApiResponse(JSON.stringify({
        error: error instanceof Error ? error.message : "Unable to submit this claim.",
      }, null, 2));
    } finally {
      setSubmitting(false);
    }
  };

  const runMcp = async (payload: object) => {
    setMcpBusy(true);
    try {
      const res = await fetch(`${apiBase}/mcp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Unable to run this MCP request.");
      if (json.state) onStateUpdate(json.state);
      setMcpOutput(JSON.stringify(json, null, 2));
    } catch (error) {
      setMcpOutput(JSON.stringify({
        error: error instanceof Error ? error.message : "Unable to run this MCP request.",
      }, null, 2));
    } finally {
      setMcpBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#101820]">API &amp; MCP</h1>
        <p className="mt-1 text-sm text-slate-500">
          {isWorkspace
            ? "Test tenant-scoped APIs against this organization's pilot storage."
            : "Test the Claims API and Model Context Protocol server against the sandbox ledger."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200/80 bg-white p-6 space-y-4">
          <div>
            <span className="font-mono text-[11px] font-semibold text-emerald-700">POST /api/v1/claims</span>
            <h2 className="mt-1 text-base font-semibold text-[#101820]">Submit a test receivable</h2>
            <p className="text-xs text-slate-500">
              {isWorkspace
                ? "Adds a test claim to this organization's persistent pilot data and queues a human-gated action."
                : "Adds a claim to Cases and queues a human-gated action."}
            </p>
          </div>

          <form onSubmit={submitClaim} className="space-y-3 text-xs">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="font-medium text-slate-600">Entity name (EN)</label>
                <input
                  value={entityName}
                  onChange={(e) => setEntityName(e.target.value)}
                  required
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="font-medium text-slate-600">Entity name (AR)</label>
                <input
                  dir="rtl"
                  value={entityNameAr}
                  onChange={(e) => setEntityNameAr(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-arabic text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="col-span-2">
                <label className="font-medium text-slate-600">Contract</label>
                <select
                  value={contractType}
                  onChange={(e) => setContractType(e.target.value as ContractType)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  <option value="Murabaha">Murabaha</option>
                  <option value="Ijarah">Ijarah</option>
                  <option value="Istisna'">Istisna&apos;</option>
                  <option value="Halal B2B Trade">Halal B2B Trade</option>
                </select>
              </div>
              <div>
                <label className="font-medium text-slate-600">Amount</label>
                <input
                  type="number"
                  min={100}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  required
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="font-medium text-slate-600">Days</label>
                <input
                  type="number"
                  min={0}
                  value={overdueDays}
                  onChange={(e) => setOverdueDays(Number(e.target.value))}
                  required
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-1.5">
                <span className="text-slate-500">Language:</span>
                {(["ar", "en"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLang(l)}
                    className={`rounded-md border px-2.5 py-1 uppercase font-medium ${
                      lang === l
                        ? "border-[#101820] bg-[#101820] text-white"
                        : "border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#101820] px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
              >
                <Play className="h-3.5 w-3.5 text-[#2dd4a7]" />
                {submitting ? "Sending..." : "Send claim"}
              </button>
            </div>
          </form>

          {apiResponse && (
            <div className="rounded-lg bg-[#101820] p-3.5 text-slate-100">
              <div
                className={`mb-1 flex items-center gap-1.5 text-[11px] ${
                  apiRequestFailed ? "text-red-300" : "text-[#2dd4a7]"
                }`}
              >
                {apiRequestFailed ? (
                  <CircleAlert className="h-3.5 w-3.5" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                )}
                {apiRequestFailed ? "Request failed" : "Request completed"}
              </div>
              <pre className="overflow-x-auto font-mono text-[11px] text-slate-200">{apiResponse}</pre>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-6 space-y-4">
          <div>
            <span className="font-mono text-[11px] font-semibold text-amber-700">POST /api/v1/mcp</span>
            <h2 className="mt-1 text-base font-semibold text-[#101820]">MCP server console</h2>
            <p className="text-xs text-slate-500">JSON-RPC 2.0 tool execution for back-office AI assistants.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {MCP_PRESETS.map((p) => (
              <button
                key={p.name}
                disabled={mcpBusy}
                onClick={() => runMcp(p.payload)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-[11px] text-slate-700 transition hover:border-slate-400 hover:bg-white disabled:opacity-50"
              >
                <Terminal className="h-3 w-3 text-emerald-700" /> {p.label}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-[#101820] p-4">
            <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>JSON-RPC RESPONSE</span>
              <span>{mcpBusy ? "running..." : "200 OK"}</span>
            </div>
            <pre className="max-h-[290px] overflow-auto font-mono text-[11px] leading-relaxed text-emerald-200">
              {mcpOutput}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
