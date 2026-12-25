"use client";

import { useState } from "react";
import type { ReceivableCase, WorkspaceState } from "@/lib/types";
import { ClassificationBadge, formatQAR, StatusBadge } from "./ui";
import {
  Send,
  ShieldCheck,
  Languages,
  Hash,
  Calendar,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";

interface CasesTabProps {
  state: WorkspaceState;
  selectedCaseId: string;
  onSelectCase: (caseId: string) => void;
  onSimulateReply: (caseId: string, text: string, lang: "en" | "ar") => Promise<void>;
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
      await onSimulateReply(active.id, text, langOverride ?? displayLang);
      if (!textOverride) setReplyText("");
      setToast("Reply classified by Qistos AI and new approval-gated action queued.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Left Case List */}
      <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-zinc-900/60 overflow-hidden flex flex-col max-h-[780px]">
        <div className="border-b border-white/10 p-3.5">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search entity, Arabic name, or ref..."
            className="w-full rounded-xl border border-white/10 bg-zinc-950/80 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-500/60 focus:outline-none"
          />
        </div>
        <div className="flex-1 overflow-y-auto divide-y divide-white/5">
          {filtered.map((c) => {
            const isActive = active?.id === c.id;
            return (
              <button
                key={c.id}
                onClick={() => onSelectCase(c.id)}
                className={`w-full p-4 text-left transition ${
                  isActive
                    ? "bg-emerald-500/10 border-l-2 border-l-emerald-400"
                    : "hover:bg-white/[0.03] border-l-2 border-l-transparent"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold text-zinc-100">{c.entityName}</div>
                    <div className="font-arabic text-[11px] text-zinc-500">{c.entityNameAr}</div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-zinc-200">
                    {formatQAR(c.overdueAmountQAR)}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <StatusBadge status={c.status} />
                  <span className="font-mono text-[10px] text-zinc-500">
                    {c.contractType} · {c.overdueDays}d
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Case Dossier */}
      {active ? (
        <div className="lg:col-span-8 space-y-4">
          {/* Header Card */}
          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-semibold text-white">{active.entityName}</h2>
                  <span className="font-arabic text-sm text-zinc-400">{active.entityNameAr}</span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {active.city}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5" /> {active.contactName} ({active.contactPhone})
                  </span>
                  <span className="font-mono text-emerald-400">{active.contractRef}</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <StatusBadge status={active.status} />
                <ClassificationBadge clsType={active.classification} />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-white/5 bg-zinc-950/60 p-3">
                <div className="text-[10px] uppercase tracking-wider text-zinc-500">Overdue</div>
                <div className="mt-1 font-mono text-sm font-semibold text-white">
                  {formatQAR(active.overdueAmountQAR)}
                </div>
              </div>
              <div className="rounded-xl border border-white/5 bg-zinc-950/60 p-3">
                <div className="text-[10px] uppercase tracking-wider text-zinc-500">Locked Profit</div>
                <div className="mt-1 font-mono text-sm font-semibold text-emerald-300">
                  {formatQAR(active.lockedProfitQAR)}
                </div>
              </div>
              <div className="rounded-xl border border-white/5 bg-zinc-950/60 p-3">
                <div className="text-[10px] uppercase tracking-wider text-zinc-500">Ta&apos;widh Cap</div>
                <div className="mt-1 font-mono text-sm font-semibold text-zinc-200">
                  {formatQAR(active.taWidHDirectCostQAR)}
                </div>
              </div>
              <div className="rounded-xl border border-white/5 bg-zinc-950/60 p-3">
                <div className="text-[10px] uppercase tracking-wider text-zinc-500">Gharamah (Charity)</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#e6c47a]">
                  {formatQAR(active.gharamahSegregatedQAR)}
                </div>
              </div>
            </div>
          </div>

          {/* Bilingual WhatsApp Outreach Thread + Simulator */}
          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <h3 className="text-sm font-semibold text-white">Bilingual WhatsApp / SMS Negotiation Thread</h3>
                <p className="text-xs text-zinc-400">
                  Live EN / AR (RTL) switching with simulated debtor reply triage
                </p>
              </div>
              <button
                onClick={() => setDisplayLang((l) => (l === "en" ? "ar" : "en"))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20"
              >
                <Languages className="h-3.5 w-3.5" />
                {displayLang === "en" ? "Switch to العربية (RTL)" : "Switch to English (LTR)"}
              </button>
            </div>

            <div className="mt-4 space-y-3 max-h-[280px] overflow-y-auto pr-1">
              {active.messages.map((m) => {
                const isDebtor = m.sender === "debtor";
                return (
                  <div
                    key={m.id}
                    className={`flex ${isDebtor ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      dir={displayLang === "ar" ? "rtl" : "ltr"}
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                        displayLang === "ar" ? "font-arabic" : ""
                      } ${
                        isDebtor
                          ? "bg-zinc-800 text-zinc-100 border border-white/10"
                          : "bg-emerald-600/25 text-emerald-50 border border-emerald-500/30"
                      }`}
                    >
                      <div className="mb-1 flex items-center justify-between gap-3 text-[10px] opacity-70">
                        <span className="font-medium capitalize">
                          {m.sender.replace("_", " ")} · {m.channel}
                        </span>
                        <span className="font-mono">{m.timestamp}</span>
                      </div>
                      <p>{displayLang === "ar" ? m.textAr : m.textEn}</p>
                      {m.intentTag && (
                        <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-black/30 px-2 py-0.5 text-[10px] text-amber-300">
                          <Sparkles className="h-2.5 w-2.5" /> AI Intent: {m.intentTag}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Simulator controls */}
            <div className="mt-4 border-t border-white/10 pt-4 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span className="text-zinc-500">Simulate debtor reply:</span>
                {SAMPLE_REPLIES.map((s) => (
                  <button
                    key={s.label}
                    disabled={sending}
                    onClick={() => handleSend(s.text, s.lang)}
                    className="rounded-full border border-white/10 bg-zinc-800/80 px-2.5 py-1 text-zinc-300 transition hover:border-emerald-500/40 hover:text-emerald-200 disabled:opacity-50"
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
                      ? "اكتب رد العميل لاختبار تصنيف قسط..."
                      : "Type a simulated debtor reply (English or Arabic)..."
                  }
                  className="flex-1 rounded-xl border border-white/10 bg-zinc-950/80 px-3.5 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-500/60 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={sending || !replyText.trim()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400 disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  {sending ? "Triage..." : "Simulate"}
                </button>
              </form>

              {toast && (
                <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-950/40 px-3 py-2 text-xs text-emerald-200">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> {toast}
                  </span>
                  <button onClick={onJumpToActions} className="font-semibold underline hover:text-white">
                    Review in Queue →
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Bottom grid: Installment Schedule + Audit Trail */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
              <h4 className="flex items-center gap-1.5 text-xs font-semibold text-white">
                <Calendar className="h-3.5 w-3.5 text-emerald-400" /> Installment Schedule (0% Compounding)
              </h4>
              <div className="mt-3 space-y-2">
                {active.installments.map((inst) => (
                  <div
                    key={`${inst.number}-${inst.dueDate}`}
                    className="flex items-center justify-between rounded-xl border border-white/5 bg-zinc-950/50 px-3 py-2 text-xs"
                  >
                    <span className="font-mono text-zinc-400">#{inst.number} · {inst.dueDate}</span>
                    <span className="font-mono font-medium text-zinc-100">{formatQAR(inst.amountQAR)}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium capitalize ${
                        inst.status === "paid"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : inst.status === "overdue"
                            ? "bg-rose-500/15 text-rose-300"
                            : inst.status === "deferred"
                              ? "bg-indigo-500/15 text-indigo-300"
                              : "bg-zinc-800 text-zinc-300"
                      }`}
                    >
                      {inst.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
              <h4 className="flex items-center gap-1.5 text-xs font-semibold text-white">
                <Hash className="h-3.5 w-3.5 text-[#d9ae59]" /> Immutable Shariah Audit Chain
              </h4>
              <div className="mt-3 space-y-2 max-h-[200px] overflow-y-auto pr-1">
                {active.auditTrail.map((ev) => (
                  <div key={ev.id} className="rounded-xl border border-white/5 bg-zinc-950/50 p-2.5 text-[11px]">
                    <div className="flex items-center justify-between text-zinc-400">
                      <span className="font-medium text-zinc-200">{ev.actor}</span>
                      <span className="font-mono text-[10px]">{ev.timestamp}</span>
                    </div>
                    <p className="mt-1 text-zinc-300">{ev.action}</p>
                    <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-[10px]">
                      <span className="text-[#d9ae59]">{ev.fiqhRef}</span>
                      <span className="font-mono text-zinc-500">sha256:{ev.hash}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
