"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Home,
  FolderOpen,
  Sparkles,
  LayoutGrid,
  Plus,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  ShieldCheck,
  Pause,
  Play,
} from "lucide-react";
import { CurrencySelect, useCurrency } from "./CurrencyProvider";

type ProtoTab = "overview" | "cases" | "ask";
type AskView = "chart" | "followup" | "open";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getMotionPreferenceSnapshot() {
  return typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerMotionPreferenceSnapshot() {
  return true;
}

const MONTHLY_POINTS = [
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

const FOLLOWUP_ROWS = [
  {
    initials: "AN",
    name: "Al-Noor Cold Chain",
    amountQAR: 42500,
    days: 14,
    priority: "Inzar",
    badgeCls: "bg-[#1a2b42] text-white",
    spark: "M2 16 L12 14 L22 12 L32 8 L42 6",
  },
  {
    initials: "DM",
    name: "Doha Marina Supplies",
    amountQAR: 28800,
    days: 47,
    priority: "Urgent",
    badgeCls: "bg-[#162235] text-white",
    spark: "M2 16 L12 15 L22 11 L32 7 L42 4",
  },
  {
    initials: "AK",
    name: "Al-Khor Packaging",
    amountQAR: 18500,
    days: 9,
    priority: "Watch",
    badgeCls: "bg-slate-200 text-slate-700",
    spark: "M2 15 L12 15 L22 13 L32 12 L42 10",
  },
  {
    initials: "GA",
    name: "Gulf Agro Trading",
    amountQAR: 62000,
    days: 29,
    priority: "Watch",
    badgeCls: "bg-slate-200 text-slate-700",
    spark: "M2 14 L12 13 L22 13 L32 11 L42 9",
  },
];

function buildSvgLine(points: number[], width: number, height: number, pad = 12) {
  const min = Math.min(...points) * 0.92;
  const max = Math.max(...points) * 1.05;
  const stepX = (width - pad * 2) / (points.length - 1);
  return points.map((v, i) => {
    const x = pad + i * stepX;
    const y = height - pad - ((v - min) / (max - min)) * (height - pad * 2);
    return { x, y };
  });
}

export function QistosPrototype({ onBookDemo }: { onBookDemo: () => void }) {
  const [tab, setTab] = useState<ProtoTab>("ask");
  const [askView, setAskView] = useState<AskView>("chart");
  const [autoPlay, setAutoPlay] = useState(true);
  const reducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreferenceSnapshot,
    getServerMotionPreferenceSnapshot
  );
  const isPlaying = autoPlay && !reducedMotion;
  const { currency, fmt, fmtCompact } = useCurrency();

  useEffect(() => {
    if (!isPlaying) return;
    const seq: AskView[] = ["chart", "followup", "open"];
    let i = 0;
    const timer = setInterval(() => {
      i = (i + 1) % seq.length;
      setTab("ask");
      setAskView(seq[i]);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const selectTab = (t: ProtoTab) => {
    setAutoPlay(false);
    setTab(t);
  };

  const selectPrompt = (v: AskView) => {
    setAutoPlay(false);
    setTab("ask");
    setAskView(v);
  };

  const coords = buildSvgLine(
    MONTHLY_POINTS.map((p) => p.value),
    420,
    120,
    10
  );
  const linePath = coords.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},112 L${coords[0].x.toFixed(1)},112 Z`;
  const lastPt = coords[coords.length - 1];

  return (
    <div className="relative mx-auto w-full max-w-[680px]">
      {/* Tablet / Desktop Bezel Frame */}
      <div className="overflow-hidden rounded-[22px] border-[5px] border-[#2b3336]/90 bg-white shadow-[0_32px_70px_-24px_rgba(12,26,22,0.28)]">
        <div className="flex h-[430px] sm:h-[450px]">
          {/* Slim Dark Left Icon Rail */}
          <aside className="flex w-12 shrink-0 flex-col items-center justify-between bg-[#101820] py-3.5 text-slate-400">
            <div className="flex flex-col items-center gap-4">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 font-arabic text-sm font-bold text-emerald-400">
                ق
              </div>
              <button
                onClick={() => selectTab("overview")}
                title="Overview"
                className={`rounded-lg p-2 transition ${
                  tab === "overview" ? "bg-white/15 text-white" : "hover:bg-white/10 hover:text-white"
                }`}
              >
                <Home className="h-4 w-4" />
              </button>
              <button
                onClick={() => selectTab("cases")}
                title="Cases"
                className={`rounded-lg p-2 transition ${
                  tab === "cases" ? "bg-white/15 text-white" : "hover:bg-white/10 hover:text-white"
                }`}
              >
                <FolderOpen className="h-4 w-4" />
              </button>
              <button
                onClick={() => selectTab("ask")}
                title="Ask Qistos"
                className={`rounded-lg p-2 transition ${
                  tab === "ask" ? "bg-white/15 text-white" : "hover:bg-white/10 hover:text-white"
                }`}
              >
                <Sparkles className="h-4 w-4" />
              </button>
            </div>
            <div
              title="Signed in as Hussein Alamutu — Al-Noor Finance"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-700 text-[11px] font-semibold text-white"
            >
              H
            </div>
          </aside>

          {/* Main Light App Area */}
          <div className="flex min-w-0 flex-1 flex-col bg-white">
            {/* Inner Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-3.5 py-2.5 text-[11px]">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => selectTab("overview")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium transition ${
                    tab === "overview"
                      ? "bg-slate-100 text-slate-900"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                  }`}
                >
                  <LayoutGrid className="h-3 w-3" /> Overview
                </button>
                <button
                  onClick={() => selectTab("cases")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium transition ${
                    tab === "cases"
                      ? "bg-slate-100 text-slate-900"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                  }`}
                >
                  <FolderOpen className="h-3 w-3" /> Cases
                  <span className="rounded bg-slate-200/80 px-1.5 py-0.2 text-[10px] font-semibold text-slate-700">
                    5
                  </span>
                </button>
                <button
                  onClick={() => selectTab("ask")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium transition ${
                    tab === "ask"
                      ? "bg-slate-100 text-slate-900 shadow-[inset_0_0_0_1px_rgba(15,23,42,0.06)]"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                  }`}
                >
                  <Sparkles className="h-3 w-3 text-emerald-600" /> Ask Qistos
                </button>
              </div>

              <div className="hidden items-center gap-2 sm:flex">
                <button
                  onClick={() => selectPrompt("chart")}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-[10px] font-medium text-slate-600 hover:bg-slate-50"
                >
                  <Plus className="h-3 w-3" /> New chat
                </button>
                <CurrencySelect className="px-2 py-1 text-[10px]" />
                <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/70 px-2 py-1 text-[10px] font-medium text-slate-700">
                  <span>Al-Noor Finance</span>
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#101820] text-[9px] font-semibold text-white">
                    H
                  </span>
                </div>
              </div>
            </div>

            {/* Inner Dynamic Content */}
            <div className="min-h-0 flex-1 overflow-hidden p-4 sm:p-5">
              {tab === "ask" && (
                <div key={`${tab}-${askView}`} className="hero-demo-screen flex h-full flex-col justify-between gap-3">
                  {/* Question bubble */}
                  <div className="flex justify-end">
                    <div className="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-medium text-slate-800">
                      {askView === "chart" && "How has recovery developed?"}
                      {askView === "followup" && "Which customers should I follow up myself?"}
                      {askView === "open" && "How many cases are open right now?"}
                    </div>
                  </div>

                  {/* AI Answer block */}
                  <div className="flex items-start gap-2.5 flex-1">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#101820] font-arabic text-xs font-bold text-emerald-400">
                      ق
                    </div>

                    <div className="flex-1 min-w-0">
                      {askView === "chart" && (
                        <div className="space-y-2.5">
                          <p className="text-xs text-slate-700">
                            Recovery is rising steadily with <span className="font-semibold text-slate-900">0% compounding riba</span>, and November was the strongest month yet.
                          </p>
                          <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-semibold text-slate-800">Recovered per month ({currency})</span>
                              <span className="text-slate-400">Last 12 months</span>
                            </div>
                            <div className="relative mt-2">
                              <svg viewBox="0 0 420 120" className="h-[118px] w-full overflow-visible">
                                <defs>
                                  <linearGradient id="qistosArea" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.16" />
                                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                                  </linearGradient>
                                </defs>
                                {[28, 56, 84].map((y) => (
                                  <line key={y} x1="10" x2="410" y1={y} y2={y} stroke="#eef2f6" strokeWidth="1" />
                                ))}
                                <path d={areaPath} fill="url(#qistosArea)" />
                                <path d={linePath} fill="none" stroke="#162235" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <circle cx={lastPt.x} cy={lastPt.y} r="4.5" fill="#10b981" stroke="#fff" strokeWidth="2" />
                              </svg>
                              <div className="absolute right-1 top-1 rounded-md bg-[#101820] px-2 py-0.5 text-[10px] font-medium text-white shadow">
                                Nov · {fmtCompact(438000)}
                              </div>
                              <div className="mt-0.5 flex justify-between px-2 text-[9px] text-slate-400">
                                {MONTHLY_POINTS.map((p) => (
                                  <span key={p.label}>{p.label}</span>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 text-[11px] text-slate-600">
                            <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
                            <span>
                              <strong className="text-emerald-700">Up 40% in a year</strong>, from {fmtCompact(312000)} to {fmtCompact(438000)} a month.
                            </span>
                          </div>
                        </div>
                      )}

                      {askView === "followup" && (
                        <div className="space-y-2.5">
                          <p className="text-xs text-slate-700">
                            These four are worth reviewing directly. Together they owe <strong className="text-slate-900">{fmt(151800)}</strong> under Murabaha &amp; Ijarah terms.
                          </p>
                          <div className="overflow-x-auto rounded-xl border border-slate-200/80 bg-white">
                            <table className="w-full text-left text-[11px]">
                              <thead>
                                <tr className="border-b border-slate-100 text-[10px] text-slate-400">
                                  <th className="px-3 py-2 font-medium">Entity</th>
                                  <th className="px-2 py-2 font-medium">Overdue</th>
                                  <th className="px-2 py-2 font-medium text-center">Days</th>
                                  <th className="hidden px-2 py-2 font-medium sm:table-cell">Trend</th>
                                  <th className="px-3 py-2 font-medium text-right">Status</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {FOLLOWUP_ROWS.map((r) => (
                                  <tr key={r.name} className="hover:bg-slate-50/70">
                                    <td className="px-3 py-2">
                                      <div className="flex items-center gap-2">
                                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[9px] font-semibold text-slate-600">
                                          {r.initials}
                                        </span>
                                        <span className="truncate font-medium text-slate-800">{r.name}</span>
                                      </div>
                                    </td>
                                    <td className="px-2 py-2 font-mono text-slate-700">{fmt(r.amountQAR)}</td>
                                    <td className="px-2 py-2 text-center font-mono text-slate-500">{r.days}</td>
                                    <td className="hidden px-2 py-2 sm:table-cell">
                                      <svg viewBox="0 0 46 20" className="h-4 w-12">
                                        <path d={r.spark} fill="none" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" />
                                        <circle cx="42" cy={r.spark.split(" ").pop()} r="2" fill="#10b981" />
                                      </svg>
                                    </td>
                                    <td className="px-3 py-2 text-right">
                                      <span className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-medium ${r.badgeCls}`}>
                                        {r.priority}
                                      </span>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {askView === "open" && (
                        <div className="space-y-2.5">
                          <p className="text-xs text-slate-700">
                            There are <strong className="text-slate-900">5 active receivables</strong> totaling {fmt(186800)}—three are waiting on human approval before WhatsApp outreach.
                          </p>
                          <div className="grid grid-cols-3 gap-2.5">
                            {[
                              { label: "Awaiting sign-off", value: "3", note: "Approval gated" },
                              { label: "Inzar protected", value: "2", note: "Zero penalty" },
                              { label: "Gharamah → Charity", value: fmt(576), note: "Segregated" },
                            ].map((s) => (
                              <div key={s.label} className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3">
                                <div className="text-[10px] text-slate-500">{s.label}</div>
                                <div className="mt-1 text-base font-semibold text-slate-900">{s.value}</div>
                                <div className="text-[10px] text-emerald-700">{s.note}</div>
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3 py-2 text-[11px] text-emerald-900">
                            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                            <span>All active proposals pass AAOIFI SS No. 3 &amp; 8 guardrails.</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Clickable Prompt Pills */}
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    {askView !== "chart" && (
                      <button
                        onClick={() => selectPrompt("chart")}
                        className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-medium text-slate-700 transition hover:border-emerald-400 hover:text-emerald-800"
                      >
                        <Sparkles className="h-2.5 w-2.5 text-emerald-500" /> How has recovery developed?
                      </button>
                    )}
                    {askView !== "followup" && (
                      <button
                        onClick={() => selectPrompt("followup")}
                        className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-medium text-slate-700 transition hover:border-emerald-400 hover:text-emerald-800"
                      >
                        <Sparkles className="h-2.5 w-2.5 text-emerald-500" /> Which customers to follow up?
                      </button>
                    )}
                    {askView !== "open" && (
                      <button
                        onClick={() => selectPrompt("open")}
                        className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-medium text-slate-700 transition hover:border-emerald-400 hover:text-emerald-800"
                      >
                        <Sparkles className="h-2.5 w-2.5 text-emerald-500" /> How many cases are open?
                      </button>
                    )}
                  </div>
                </div>
              )}

              {tab === "overview" && (
                <div key={tab} className="hero-demo-screen h-full space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Active Overdue", val: fmtCompact(151800), sub: "0% riba" },
                      { label: "Recovered (Nov)", val: fmtCompact(438000), sub: "+40% YoY" },
                      { label: "Pending Sign-off", val: "3 actions", sub: "Human-gated" },
                    ].map((k) => (
                      <div key={k.label} className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3">
                        <div className="text-[10px] text-slate-500">{k.label}</div>
                        <div className="mt-1 text-base font-semibold text-slate-900">{k.val}</div>
                        <div className="text-[10px] text-emerald-700">{k.sub}</div>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-slate-800">Shariah Recovery Workflow</span>
                      <span className="text-emerald-700 font-medium">All checks green</span>
                    </div>
                    <div className="mt-3 space-y-2 text-[11px] text-slate-600">
                      {[
                        "ERP ledger synced · 5 overdue Murabaha / Ijarah invoices",
                        "Bilingual Arabic/English WhatsApp reminders queued",
                        `Gharamah segregated to Qatar Charity escrow (${fmt(576)})`,
                      ].map((line) => (
                        <div key={line} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                          <span>{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Link
                    href="/demo"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-900"
                  >
                    Open full interactive workspace <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}

              {tab === "cases" && (
                <div key={tab} className="hero-demo-screen h-full space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-semibold text-slate-900">Active Receivables (5)</div>
                    <Link href="/demo" className="text-[11px] font-medium text-emerald-700 hover:underline">
                      Open dossiers →
                    </Link>
                  </div>
                  <div className="divide-y divide-slate-100 rounded-xl border border-slate-200/80 bg-white">
                    {FOLLOWUP_ROWS.map((r) => (
                      <div key={r.name} className="flex items-center justify-between px-3 py-2.5 text-[11px]">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-[10px] font-semibold text-slate-600">
                            {r.initials}
                          </span>
                          <div>
                            <div className="font-medium text-slate-800">{r.name}</div>
                            <div className="text-[10px] text-slate-400">{r.days} days overdue</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-medium text-slate-700">{fmt(r.amountQAR)}</span>
                          <span className={`rounded-md px-2 py-0.5 text-[10px] font-medium ${r.badgeCls}`}>
                            {r.priority}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Callout Strip inside the frame */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/80 px-4 py-2.5 text-[11px]">
              <div className="flex items-center gap-2 text-slate-600">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#101820] font-arabic text-[11px] font-bold text-emerald-400">
                  ق
                </span>
                <span>
                  <strong className="text-slate-900">Like what you see?</strong> Book a demo, and we&apos;ll show you the rest of Qistos.
                </span>
              </div>
              <button
                onClick={onBookDemo}
                className="inline-flex items-center gap-1 rounded-full bg-[#101820] px-3 py-1 text-[10px] font-semibold text-white transition hover:bg-slate-800"
              >
                Book a demo <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Auto-cycle subtle indicator */}
      <div className="mt-2.5 flex items-center justify-center gap-2 text-[10px] text-slate-500">
        <button
          type="button"
          disabled={reducedMotion}
          onClick={() => setAutoPlay((playing) => !playing)}
          aria-label={reducedMotion ? "Auto-play disabled by reduced motion preference" : isPlaying ? "Pause preview" : "Play preview"}
          className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 font-medium text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          {reducedMotion ? "Motion reduced" : isPlaying ? "Pause preview" : "Play preview"}
        </button>
        <span>
          {reducedMotion
            ? "Auto-play is off"
            : "Interactive preview · Click any tab or prompt to explore"}
        </span>
      </div>
    </div>
  );
}
