"use client";

import { useState } from "react";
import type { ReceivableCase, WorkspaceState } from "@/lib/types";
import { ClassificationBadge, initialsOf, StatusBadge } from "./ui";
import { Send, ShieldCheck, Languages, Hash, Calendar, MapPin, Phone } from "lucide-react";
import { useCurrency } from "./CurrencyProvider";

interface CasesTabProps {
  state: WorkspaceState;
  selectedCaseId: string;
  onSelectCase: (caseId: string) => void;
  onSimulateReply: (caseId: string, text: string, lang: "en" | "ar") => Promise<boolean>;
  onJumpToActions: () => void;
}

const SAMPLE_REPLIES = [
  {
    label: "Hardship (EN)",
    lang: "en" as const,
    text: "Our shipment was delayed at Hamad Port due to customs loss. We cannot pay full this week.",
  },
  {
    label: "Installment (AR)",
    lang: "ar" as const,
    text: "هل يمكن تقسيط المبلغ على 3 أشهر بدون غرامات؟",
  },
  {
    label: "Dispute (EN)",
    lang: "en" as const,
    text: "There is a wrong invoice amount and damaged units on delivery.",
  },
];

export function CasesTab({
  state,
  selectedCaseId,
  onSelectCase,
  onSimulateReply,
  onJumpToActions,
}: CasesTabProps) {
  const [search, setSearch] = useState("");
  const [displayLang, setDisplayLang] = useState<"en" | "ar">("en");
  const [replyText, setReplyText] = useState("");
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const { fmt } = useCurrency();

  const filtered = state.cases.filter(
    (c) =>
      c.entityName.toLowerCase().includes(search.toLowerCase()) ||
      c.entityNameAr.includes(search) ||
      c.contractRef.toLowerCase().includes(search.toLowerCase())
  );

  const active: ReceivableCase | undefined =
    state.cases.find((c) => c.id === selectedCaseId) || filtered[0] || state.cases[0];

  const handleSend = async (textOverride?: string, langOverride?: "en" | "ar") => {
    const text = (textOverride ?? replyText).trim();
    if (!active || !text) return;
    setSending(true);
    setToast(null);
    try {
      const saved = await onSimulateReply(active.id, text, langOverride ?? displayLang);
      if (!saved) return;
      if (!textOverride) setReplyText("");
      setToast("Reply classified and queued in Approvals.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#101820]">Cases</h1>
        <p className="mt-1 text-sm text-slate-500">
          Inspect active receivables, switch between English and Arabic, and simulate debtor replies.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left List */}
        <div className="lg:col-span-4 rounded-xl border border-slate-200/80 bg-white overflow-hidden flex flex-col max-h-[760px]">
          <div className="border-b border-slate-100 p-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer or contract ref..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
            />
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {filtered.length === 0 && (
              <p className="p-5 text-center text-xs leading-5 text-slate-500">
                No cases yet. Add a synthetic test receivable from API &amp; MCP to get started.
              </p>
            )}
            {filtered.map((c) => {
              const isActive = active?.id === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => onSelectCase(c.id)}
                  className={`w-full p-4 text-left transition ${
                    isActive
                      ? "bg-emerald-50/50 border-l-2 border-l-emerald-600"
                      : "hover:bg-slate-50/70 border-l-2 border-l-transparent"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-semibold text-slate-600">
                        {initialsOf(c.entityName)}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold text-[#101820]">{c.entityName}</div>
                        <div className="font-mono text-[10px] text-slate-400">{c.contractRef}</div>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-800 whitespace-nowrap">
                      {fmt(c.overdueAmountQAR)}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <StatusBadge status={c.status} />
                    <span className="font-mono text-[11px] text-slate-400">{c.overdueDays}d overdue</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Dossier */}
        {active ? (
          <div className="lg:col-span-8 space-y-5">
            <div className="rounded-xl border border-slate-200/80 bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="text-lg font-semibold text-[#101820]">{active.entityName}</h2>
                    <span className="font-arabic text-sm text-slate-400">{active.entityNameAr}</span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {active.city}</span>
                    <span className="inline-flex items-center gap-1"><Phone className="h-3.5 w-3.5" /> {active.contactName}</span>
                    <span className="font-mono text-emerald-700">{active.contractRef}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={active.status} />
                  <ClassificationBadge clsType={active.classification} />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: "Overdue", val: fmt(active.overdueAmountQAR) },
                  { label: "Locked profit", val: fmt(active.lockedProfitQAR) },
                  { label: "Ta'widh cost cap", val: fmt(active.taWidHDirectCostQAR) },
                  { label: "Gharamah (charity)", val: fmt(active.gharamahSegregatedQAR) },
                ].map((k) => (
                  <div key={k.label} className="rounded-lg border border-slate-100 bg-slate-50/70 p-3">
                    <div className="text-[11px] text-slate-500">{k.label}</div>
                    <div className="mt-1 font-mono text-sm font-semibold text-[#101820]">{k.val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp Thread */}
            <div className="rounded-xl border border-slate-200/80 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-sm font-semibold text-[#101820]">WhatsApp &amp; SMS conversation</h3>
                  <p className="text-xs text-slate-500">Bilingual negotiation with automated intent classification</p>
                </div>
                <button
                  onClick={() => setDisplayLang((l) => (l === "en" ? "ar" : "en"))}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  <Languages className="h-3.5 w-3.5 text-emerald-700" />
                  {displayLang === "en" ? "العربية (RTL)" : "English (LTR)"}
                </button>
              </div>

              <div className="mt-4 space-y-3 max-h-[270px] overflow-y-auto pr-1">
                {active.messages.map((m) => {
                  const isDebtor = m.sender === "debtor";
                  return (
                    <div key={m.id} className={`flex ${isDebtor ? "justify-start" : "justify-end"}`}>
                      <div
                        dir={displayLang === "ar" ? "rtl" : "ltr"}
                        className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                          displayLang === "ar" ? "font-arabic" : ""
                        } ${
                          isDebtor
                            ? "bg-slate-100 text-slate-800 rounded-tl-sm"
                            : "bg-[#101820] text-white rounded-tr-sm"
                        }`}
                      >
                        <div className="mb-1 flex items-center justify-between gap-3 text-[10px] opacity-65">
                          <span className="capitalize">{m.sender.replace("_", " ")}</span>
                          <span className="font-mono">{m.timestamp}</span>
                        </div>
                        <p>{displayLang === "ar" ? m.textAr : m.textEn}</p>
                        {m.intentTag && (
                          <div className="mt-1.5 inline-block rounded bg-white/80 px-1.5 py-0.5 text-[10px] font-medium text-slate-700">
                            Intent: {m.intentTag}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="text-slate-400">Try a reply:</span>
                  {SAMPLE_REPLIES.map((s) => (
                    <button
                      key={s.label}
                      disabled={sending}
                      onClick={() => handleSend(s.text, s.lang)}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-600 transition hover:border-emerald-400 hover:text-emerald-800 disabled:opacity-50"
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="flex gap-2"
                >
                  <input
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    dir={displayLang === "ar" ? "rtl" : "ltr"}
                    placeholder={
                      displayLang === "ar"
                        ? "اكتب رد العميل لمحاكاة التصنيف..."
                        : "Simulate a customer reply in English or Arabic..."
                    }
                    className="flex-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={sending || !replyText.trim()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#101820] px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5 text-[#2dd4a7]" />
                    {sending ? "Running..." : "Send"}
                  </button>
                </form>

                {toast && (
                  <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" /> {toast}
                    </span>
                    <button onClick={onJumpToActions} className="font-semibold underline">
                      Open Approvals →
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom two cards */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 bg-white p-5">
                <h4 className="flex items-center gap-1.5 text-xs font-semibold text-[#101820]">
                  <Calendar className="h-3.5 w-3.5 text-emerald-700" /> Installment schedule
                </h4>
                <div className="mt-3 space-y-2">
                  {active.installments.map((inst) => (
                    <div
                      key={`${inst.number}-${inst.dueDate}`}
                      className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs"
                    >
                      <span className="font-mono text-slate-500">#{inst.number} · {inst.dueDate}</span>
                      <span className="font-mono font-medium text-[#101820]">{fmt(inst.amountQAR)}</span>
                      <span className="capitalize text-[11px] text-slate-600">{inst.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-white p-5">
                <h4 className="flex items-center gap-1.5 text-xs font-semibold text-[#101820]">
                  <Hash className="h-3.5 w-3.5 text-amber-700" /> Shariah audit log
                </h4>
                <div className="mt-3 space-y-2 max-h-[180px] overflow-y-auto pr-1">
                  {active.auditTrail.map((ev) => (
                    <div key={ev.id} className="rounded-lg bg-slate-50 p-2.5 text-[11px]">
                      <div className="flex items-center justify-between text-slate-500">
                        <span className="font-medium text-slate-800">{ev.actor}</span>
                        <span className="font-mono text-[10px]">{ev.timestamp}</span>
                      </div>
                      <p className="mt-0.5 text-slate-600">{ev.action}</p>
                      <div className="mt-1 font-mono text-[10px] text-slate-400">sha256:{ev.hash}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-8 rounded-xl border border-dashed border-slate-200 bg-white p-10 text-center">
            <h2 className="text-sm font-semibold text-[#101820]">No cases in this organization</h2>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Create a synthetic test receivable in API &amp; MCP. This workspace does not contain demo cases.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
