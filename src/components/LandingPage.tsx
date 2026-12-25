"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Languages,
  Lock,
  Plug,
  Scale,
  Sparkles,
  Terminal,
  UserCheck,
  X,
  Building2,
  Landmark,
  Briefcase,
  Truck,
  Repeat,
  Home,
} from "lucide-react";
import { QistosPrototype } from "./QistosPrototype";

export function LandingPage() {
  const [gateDecision, setGateDecision] = useState<"pending" | "approved" | "rejected">("pending");
  const [demoOpen, setDemoOpen] = useState(false);

  // Book a demo form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [portfolioType, setPortfolioType] = useState("Murabaha SME Lending");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const openDemo = () => {
    setSubmittedMsg(null);
    setFormError(null);
    setDemoOpen(true);
  };

  const handleBookDemo = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);
    try {
      const res = await fetch("/api/v1/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, portfolioType, notes }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFormError(json?.error || "Could not submit your request.");
        return;
      }
      setSubmittedMsg(json.message || "Demo request received. We'll be in touch within 24 hours.");
      setName("");
      setEmail("");
      setCompany("");
      setNotes("");
    } catch {
      setFormError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f9fbfa] text-[#0f1f1b]">
      {/* Hero Wrapper with Audun-style diagonal frosted mint/teal/sage ribbed glass */}
      <div className="relative overflow-hidden border-b border-slate-200/70">
        {/* Background gradient & ribbed glass bands */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, #f8faf9 0%, #eef5f2 24%, #bfeadf 40%, #8cdbc8 48%, #d9efe8 58%, #f6f8f7 76%, #e7f0ed 100%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "repeating-linear-gradient(155deg, rgba(255,255,255,0.65) 0px, rgba(255,255,255,0.65) 28px, rgba(16,185,129,0.06) 28px, rgba(16,185,129,0.06) 54px, rgba(15,23,42,0.03) 54px, rgba(15,23,42,0.03) 62px)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f9fbfa] to-transparent"
        />

        {/* Navbar inside hero wrapper */}
        <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <div className="flex items-center gap-8">
            <a href="#" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#101820] text-sm font-bold text-emerald-400">
                Q
              </div>
              <span className="text-lg font-semibold tracking-tight text-[#101820]">Qistos</span>
            </a>
            <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
              <a href="#how-it-works" className="transition hover:text-[#101820]">How it works</a>
              <a href="#intelligence" className="transition hover:text-[#101820]">Intelligence</a>
              <a href="#developers" className="transition hover:text-[#101820]">Developers</a>
              <a href="#pricing" className="transition hover:text-[#101820]">Pricing</a>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/demo"
              className="hidden rounded-lg border border-slate-300/80 bg-white/85 px-3.5 py-2 text-xs font-semibold text-slate-800 backdrop-blur transition hover:bg-white sm:inline-flex"
            >
              Business portal
            </Link>
            <button
              onClick={openDemo}
              className="inline-flex items-center rounded-lg bg-[#2dd4a7] px-4 py-2 text-xs font-semibold text-[#0c1a16] shadow-xs transition hover:bg-[#22c498]"
            >
              Book a demo
            </button>
          </div>
        </header>

        {/* Hero Main Content */}
        <section className="relative z-10 mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 md:pt-14 md:pb-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-6">
              <h1 className="text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#101820] sm:text-5xl lg:text-[58px]">
                A calmer way to settle things
              </h1>
              <p className="max-w-md text-base leading-relaxed text-slate-700 sm:text-lg">
                Qistos automates the busywork in Shariah-compliant receivables recovery, so teams can focus on the conversations that matter.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={openDemo}
                  className="group inline-flex items-center overflow-hidden rounded-lg bg-[#101820] text-sm font-medium text-white shadow-sm transition hover:bg-[#1a2633]"
                >
                  <span className="px-5 py-3">Book a demo</span>
                  <span className="flex h-11 w-11 items-center justify-center bg-[#2dd4a7] text-[#101820] transition group-hover:bg-[#3ee0b4]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300/80 bg-white/80 px-4 py-3 text-sm font-medium text-slate-800 backdrop-blur transition hover:bg-white"
                >
                  Open full demo
                </Link>
              </div>
            </div>

            {/* Right Interactive Tablet/Desktop Prototype */}
            <div className="lg:col-span-7">
              <QistosPrototype onBookDemo={openDemo} />

              {/* Trust Row directly beneath prototype (Audun layout) */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-xs font-medium text-slate-600 lg:justify-start lg:pl-4">
                <span className="text-slate-500">Built for</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-emerald-600 text-[10px] font-bold text-white">
                    Q
                  </span>
                  QSTP Accelerate
                </span>
                <span className="font-semibold text-slate-700">AAOIFI SS No. 3 &amp; 8</span>
                <span className="font-semibold text-slate-700">0% Compounding Riba</span>
                <span className="font-semibold text-slate-700">Doha · WANA</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* How It Works (4 clean pillars) */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
            How tomorrow&apos;s ethical recovery works
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#101820] sm:text-4xl">
            Built for Shariah compliance from the first message.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Conventional collections break in Islamic finance because they rely on compounding penalties and pressure scripts. Qistos replaces them with calm, structured resolution.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Plug,
              title: "Connect your systems",
              body: "Ingest overdue Murabaha, Ijarah, and B2B invoices automatically from your ERP, core banking, or Claims API—no spreadsheets sent by hand.",
            },
            {
              icon: Languages,
              title: "Right channel & language",
              body: "Tailor Arabic or English outreach across WhatsApp, SMS, email, and voice based on tenure, payment history, and preferred timing.",
            },
            {
              icon: Scale,
              title: "A zero-riba plan that fits",
              body: "Offer self-serve payment links and installment resets locked at the original price. Ta'widh stays capped at actual cost; Gharamah routes to charity.",
            },
            {
              icon: UserCheck,
              title: "A person when it matters",
              body: "Genuine hardship (Inzar ila Maysarah) pauses reminders immediately. Suspected willful delay (Mumatil) escalates to caseworkers with full context.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 transition hover:border-emerald-300 hover:shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-[#101820]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Qistos Intelligence (Approval-Gated Agent Pattern) */}
      <section id="intelligence" className="border-y border-slate-200/70 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 md:py-24">
          <div className="lg:col-span-5 space-y-4">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" /> Qistos Intelligence
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#101820] sm:text-4xl">
              AI spots the signal. Your team makes the call.
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Qistos monitors tenure, late-payment drift, and incoming replies—then proposes one concrete Shariah-checked action. Nothing high-stakes reaches a customer without an explicit Approve or Reject.
            </p>
            <div className="pt-2">
              <Link
                href="/demo"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-900"
              >
                Open the business portal <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#f8faf9] p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono font-semibold text-emerald-700">SIGNAL · ACT-901</span>
                <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800">
                  Human Approval Required
                </span>
              </div>

              <h3 className="mt-3 text-lg font-semibold text-[#101820]">
                38-month clean SME client showing 14-day payment drift
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Al-Noor Cold Chain WLL requested a 3-month split after a verified Hamad Port clearance delay. Recommended mitigation: lock the original Murabaha price (0% compounding fee) and send a bilingual confirmation link.
              </p>

              <div className="mt-4 rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-xs text-slate-700">
                <strong className="text-amber-800">Fiqh reference:</strong> AAOIFI Shariah Standard No. 8 §5/6 — Rescheduling without increasing the locked Murabaha price.
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {gateDecision === "pending" ? (
                  <>
                    <button
                      onClick={() => setGateDecision("approved")}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#101820] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2dd4a7]" /> Approve &amp; send
                    </button>
                    <button
                      onClick={() => setGateDecision("rejected")}
                      className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                    >
                      Reject
                    </button>
                  </>
                ) : (
                  <div className="flex w-full items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900">
                    <span>
                      {gateDecision === "approved"
                        ? "✓ Approved — WhatsApp offer queued and hash-logged to audit trail."
                        : "Rejected — Held back for manual officer follow-up."}
                    </span>
                    <button
                      onClick={() => setGateDecision("pending")}
                      className="underline text-emerald-800 hover:text-emerald-950"
                    >
                      Reset
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Developers: Claims API & MCP */}
      <section id="developers" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              <Terminal className="h-3.5 w-3.5" /> Developer Surface
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#101820] sm:text-4xl">
              Claims API and MCP server out of the box.
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Submit single or batch Murabaha receivables over REST, or connect internal assistants via Model Context Protocol (MCP).
            </p>
          </div>
          <Link
            href="/demo"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            Test live API &amp; MCP <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl bg-[#101820] p-6 text-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#2dd4a7]">
              <span>POST /api/v1/claims</span>
              <span className="text-slate-400">REST</span>
            </div>
            <pre className="mt-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-200">{`{
  "entityName": "Pearl Solar Trading WLL",
  "contractType": "Murabaha",
  "overdueAmountQAR": 29500,
  "overdueDays": 11,
  "preferredLang": "ar"
}`}</pre>
          </div>

          <div className="overflow-hidden rounded-2xl bg-[#101820] p-6 text-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-[11px] font-mono text-amber-300">
              <span>POST /api/v1/mcp</span>
              <span className="text-slate-400">JSON-RPC 2.0</span>
            </div>
            <pre className="mt-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-200">{`{
  "method": "tools/call",
  "params": {
    "name": "propose_restructure",
    "arguments": { "overdueAmountQAR": 42500, "months": 3 }
  }
}`}</pre>
          </div>
        </div>
      </section>

      {/* Transparent Pricing */}
      <section id="pricing" className="border-y border-slate-200/70 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">Pricing</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#101820] sm:text-4xl">
              No fixed costs to get started.
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Run a controlled 30-day pilot with zero upfront software licensing. Revenue aligns strictly with recovered principal—never late penalties or Gharamah.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { label: "Setup fee", value: "QAR 0", desc: "Connect your ledger or upload a pilot batch of overdue invoices at no cost." },
              { label: "Subscription fee", value: "QAR 0", desc: "No recurring seat fee while we prove recovery lift and DSO reduction together." },
              { label: "Per-case submission", value: "QAR 0", desc: "Submit Murabaha, Ijarah, or B2B trade claims freely—pay only on results." },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-200/80 bg-[#f9fbfa] p-6">
                <div className="text-xs font-medium text-slate-500">{item.label}</div>
                <div className="mt-2 text-3xl font-semibold tracking-tight text-[#101820]">{item.value}</div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <h2 className="text-center text-2xl font-semibold tracking-tight text-[#101820] sm:text-3xl">
          Tailored for Shariah-first teams
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { icon: Landmark, label: "Islamic Banks" },
            { icon: Building2, label: "Murabaha SMEs" },
            { icon: Briefcase, label: "Microfinance" },
            { icon: Truck, label: "Halal B2B Trade" },
            { icon: Home, label: "Ijarah Leasing" },
            { icon: Repeat, label: "Takaful & Plans" },
          ].map((ind) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.label}
                className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-6 text-center"
              >
                <Icon className="h-5 w-5 text-emerald-700" />
                <span className="text-xs font-medium text-slate-700">{ind.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div className="rounded-3xl bg-[#101820] px-6 py-14 text-center text-white sm:px-12">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-[#2dd4a7]">
            <Lock className="h-5 w-5" />
          </div>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Recover cash flow without compromising Shariah.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
            Launching pilots in Doha, Qatar and expanding across WANA. Book a 20-minute walkthrough or explore the full business portal now.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={openDemo}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2dd4a7] px-6 py-3 text-sm font-semibold text-[#101820] transition hover:bg-[#3ee0b4]"
            >
              Book a demo <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Open business portal
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/70 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-xs text-slate-500 sm:px-8">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#101820]">Qistos</span>
            <span>·</span>
            <span>Shariah-Compliant Receivables &amp; Restructuring</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/demo" className="hover:text-[#101820]">Business portal</Link>
            <a href="#developers" className="hover:text-[#101820]">API &amp; MCP</a>
            <button onClick={openDemo} className="hover:text-[#101820]">Book a demo</button>
            <span>Doha, Qatar</span>
          </div>
        </div>
      </footer>

      {/* Book a Demo Modal */}
      {demoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#101820]/50 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7">
            <button
              onClick={() => setDemoOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-800"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Qistos Demo
            </div>
            <h3 className="mt-1 text-xl font-semibold text-[#101820]">Book a walkthrough</h3>
            <p className="mt-1 text-xs text-slate-500">
              See how Qistos plugs into your Murabaha or B2B receivables workflow in 20 minutes.
            </p>

            {submittedMsg ? (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
                <CheckCircle2 className="mx-auto h-7 w-7 text-emerald-700" />
                <p className="mt-2 text-sm font-medium text-emerald-950">{submittedMsg}</p>
                <div className="mt-4 flex justify-center gap-2">
                  <Link
                    href="/demo"
                    className="rounded-lg bg-[#101820] px-4 py-2 text-xs font-semibold text-white"
                  >
                    Open business portal
                  </Link>
                  <button
                    onClick={() => setDemoOpen(false)}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookDemo} className="mt-5 space-y-3.5 text-xs">
                <div>
                  <label className="font-medium text-slate-700">Full name</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Khalid Al-Mansoori"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] focus:border-emerald-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-700">Work email</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="khalid@company.qa"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] focus:border-emerald-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-700">Institution / Company</label>
                  <input
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Al-Noor Finance WLL"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] focus:border-emerald-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-700">Portfolio focus</label>
                  <select
                    value={portfolioType}
                    onChange={(e) => setPortfolioType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] focus:border-emerald-600 focus:outline-none"
                  >
                    <option>Murabaha SME Lending</option>
                    <option>Islamic Bank Retail / Auto</option>
                    <option>Ijarah Leasing</option>
                    <option>Halal B2B Trade Credit</option>
                    <option>Islamic Microfinance</option>
                  </select>
                </div>
                <div>
                  <label className="font-medium text-slate-700">Notes (optional)</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Monthly overdue volume or ERP stack..."
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                {formError && <p className="text-xs text-rose-600">{formError}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-[#101820] py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
                >
                  {submitting ? "Submitting..." : "Request demo →"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
