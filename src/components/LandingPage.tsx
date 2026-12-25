"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Languages,
  Lock,
  MessageSquare,
  Plug,
  Scale,
  ShieldCheck,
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

export function LandingPage() {
  const [heroLang, setHeroLang] = useState<"en" | "ar">("en");
  const [planAccepted, setPlanAccepted] = useState(false);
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
    <div className="min-h-screen bg-[#fafbf9] text-[#0c1a16]">
      {/* Minimal Editorial Navbar */}
      <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-[#fafbf9]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0c1a16] text-sm font-semibold text-emerald-400">
              Q
            </div>
            <span className="text-base font-semibold tracking-tight text-[#0c1a16]">Qistos</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-[#3d4d47] md:flex">
            <a href="#how-it-works" className="transition hover:text-[#0c1a16]">How it works</a>
            <a href="#intelligence" className="transition hover:text-[#0c1a16]">Intelligence</a>
            <a href="#developers" className="transition hover:text-[#0c1a16]">Developers</a>
            <a href="#pricing" className="transition hover:text-[#0c1a16]">Pricing</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/demo"
              className="hidden rounded-full px-3.5 py-2 text-sm font-medium text-[#2c3c36] transition hover:bg-black/[0.04] sm:inline-flex"
            >
              Live sandbox
            </Link>
            <button
              onClick={openDemo}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0c1a16] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#173028]"
            >
              Book a demo <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-20 sm:px-8 md:pt-24 md:pb-28">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-700/15 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-900">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              Built for Islamic finance across Qatar &amp; WANA
            </div>

            <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#0c1a16] sm:text-5xl lg:text-[56px]">
              A calmer way to settle receivables.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#44544e] sm:text-lg">
              Qistos automates the busywork in overdue Murabaha, Ijarah, and B2B trade recovery with bilingual AI agents—enforcing <span className="font-medium text-[#0c1a16]">zero compounding riba</span> and human sign-off on every high-stakes decision.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={openDemo}
                className="inline-flex items-center gap-2 rounded-full bg-[#0c1a16] px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#173028]"
              >
                Book a demo <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-3 text-sm font-medium text-[#0c1a16] transition hover:border-black/30 hover:bg-neutral-50"
              >
                Explore live console
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-[#596862]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-700" /> Zero custody licensing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-700" /> AAOIFI SS No. 3 &amp; 8 ready
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-700" /> Arabic &amp; English native
              </span>
            </div>
          </div>

          {/* Interactive Hero Preview Card (Audun-style simulated conversation) */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-md rounded-3xl border border-black/[0.08] bg-white p-5 shadow-[0_24px_60px_-24px_rgba(12,26,22,0.16)] sm:p-6">
              <div className="flex items-center justify-between border-b border-black/[0.06] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#0c1a16]">Qistos WhatsApp Agent</div>
                    <div className="text-[11px] text-[#64736d]">Al-Noor Cold Chain · MRB-2026-0842</div>
                  </div>
                </div>
                <button
                  onClick={() => setHeroLang((l) => (l === "en" ? "ar" : "en"))}
                  className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-[#fafbf9] px-2.5 py-1 text-[11px] font-medium text-[#2c3c36] transition hover:border-emerald-600/40"
                >
                  <Languages className="h-3 w-3 text-emerald-700" />
                  {heroLang === "en" ? "العربية" : "English"}
                </button>
              </div>

              <div
                dir={heroLang === "ar" ? "rtl" : "ltr"}
                className={`mt-4 space-y-3 text-xs leading-relaxed ${heroLang === "ar" ? "font-arabic" : ""}`}
              >
                <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-[#0c1a16] px-4 py-2.5 text-white">
                  {heroLang === "en"
                    ? "Assalamu Alaikum Khalid — installment #3 (QAR 42,500) is 13 days past due. No compounding interest applies. Would a short split help?"
                    : "السلام عليكم أستاذ خالد — القسط رقم 3 (42,500 ر.ق) تأخر 13 يوماً. لا توجد أي فوائد مركبة. هل تساعدكم جدولة مبسطة؟"}
                </div>

                <div className="mr-auto max-w-[88%] rounded-2xl rounded-tl-sm bg-[#f2f4f2] px-4 py-2.5 text-[#1c2b25]">
                  {heroLang === "en"
                    ? "Wa Alaikum Assalam. Two shipments were held at Hamad Port. Can we split this over 3 months?"
                    : "وعليكم السلام. تأخرت حاويتان في ميناء حمد. هل يمكن تقسيم المبلغ على 3 أشهر؟"}
                </div>

                <div className="ml-auto max-w-[90%] rounded-2xl rounded-tr-sm border border-emerald-700/15 bg-emerald-50/80 px-4 py-3 text-[#0f362d]">
                  <p>
                    {heroLang === "en"
                      ? "Of course. Here is a zero-riba 3-month plan locked at the original Murabaha price:"
                      : "بكل سرور. إليكم خطة تقسيط على 3 أشهر بدون ربا وبنفس السعر الأصلي للعقد:"}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between rounded-xl bg-white px-3 py-2 text-[11px] font-medium border border-emerald-900/10">
                    <span>{heroLang === "en" ? "3 × QAR 14,167 / mo" : "3 × 14,167 ر.ق / شهرياً"}</span>
                    <span className="text-emerald-700">{heroLang === "en" ? "0% penalty" : "0% غرامات"}</span>
                  </div>
                  <button
                    onClick={() => setPlanAccepted(true)}
                    className={`mt-2.5 w-full rounded-xl py-2 text-[11px] font-semibold transition ${
                      planAccepted
                        ? "bg-emerald-700 text-white"
                        : "bg-[#0c1a16] text-white hover:bg-[#173028]"
                    }`}
                  >
                    {planAccepted
                      ? heroLang === "en"
                        ? "✓ Confirmed · Logged to Shariah audit trail"
                        : "✓ تم التأكيد والتوثيق في سجل التدقيق الشرعي"
                      : heroLang === "en"
                        ? "Approve & send plan"
                        : "اعتماد وإرسال الخطة"}
                  </button>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between pt-2 text-[10px] text-[#6d7c76]">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3 text-emerald-700" />
                  AAOIFI SS No. 8 §5/6 verified
                </span>
                <span className="font-mono">0% riba</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credibility / Alignment Strip */}
      <section className="border-y border-black/[0.06] bg-white/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-7 sm:px-8 text-xs font-medium uppercase tracking-widest text-[#687771]">
          <span>Targeting QSTP Accelerate</span>
          <span>Doha · Qatar</span>
          <span>AAOIFI SS No. 3 &amp; 8</span>
          <span>Human-in-the-Loop AI</span>
          <span>API &amp; MCP Native</span>
        </div>
      </section>

      {/* How It Works (4 Audun-style pillars) */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
            How tomorrow&apos;s ethical recovery works
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0c1a16] sm:text-4xl">
            Built for Shariah compliance from the first message.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4f5f59] sm:text-base">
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
              title: "Right channel, tone & language",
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
                className="rounded-2xl border border-black/[0.07] bg-white p-6 transition hover:border-emerald-700/25 hover:shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-[#0c1a16]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52625c]">{item.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Qistos Intelligence (Approval-Gated Agent Pattern) */}
      <section id="intelligence" className="border-y border-black/[0.06] bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 md:py-24">
          <div className="lg:col-span-5 space-y-4">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-800">
              <Sparkles className="h-3.5 w-3.5" /> Qistos Intelligence
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#0c1a16] sm:text-4xl">
              AI spots the signal. Your team makes the call.
            </h2>
            <p className="text-sm leading-relaxed text-[#4f5f59] sm:text-base">
              Qistos monitors tenure, late-payment drift, and incoming replies—then proposes one concrete Shariah-checked action. Nothing high-stakes reaches a customer without an explicit Approve or Reject.
            </p>
            <div className="pt-2">
              <Link
                href="/demo"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950"
              >
                Try the full approval queue in the sandbox <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-black/[0.08] bg-[#fafbf9] p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono font-semibold text-emerald-800">SIGNAL · ACT-901</span>
                <span className="rounded-full border border-amber-600/25 bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-900">
                  Human Approval Required
                </span>
              </div>

              <h3 className="mt-3 text-lg font-semibold text-[#0c1a16]">
                38-month clean SME client showing 14-day payment drift
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4b5b55]">
                Al-Noor Cold Chain WLL requested a 3-month split after a verified Hamad Port clearance delay. Recommended mitigation: lock the original Murabaha price (0% compounding fee) and send a bilingual confirmation link.
              </p>

              <div className="mt-4 rounded-xl border border-black/[0.06] bg-white px-4 py-3 text-xs text-[#7a5b1e]">
                <strong>Fiqh reference:</strong> AAOIFI Shariah Standard No. 8 §5/6 — Rescheduling without increasing the locked Murabaha price.
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {gateDecision === "pending" ? (
                  <>
                    <button
                      onClick={() => setGateDecision("approved")}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0c1a16] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#173028]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Approve &amp; send
                    </button>
                    <button
                      onClick={() => setGateDecision("rejected")}
                      className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-xs font-medium text-[#2c3c36] transition hover:bg-neutral-50"
                    >
                      Reject
                    </button>
                  </>
                ) : (
                  <div className="flex w-full items-center justify-between rounded-xl border border-emerald-700/20 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900">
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
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-800">
              <Terminal className="h-3.5 w-3.5" /> Developer Surface
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0c1a16] sm:text-4xl">
              Claims API and MCP server out of the box.
            </h2>
            <p className="mt-2 text-sm text-[#4f5f59] sm:text-base">
              Submit single or batch Murabaha receivables over REST, or connect internal assistants via Model Context Protocol (MCP).
            </p>
          </div>
          <Link
            href="/demo"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-semibold text-[#0c1a16] hover:bg-neutral-50"
          >
            Test live API &amp; MCP <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl bg-[#0c1a16] p-6 text-zinc-100 shadow-sm">
            <div className="flex items-center justify-between text-[11px] font-mono text-emerald-400">
              <span>POST /api/v1/claims</span>
              <span className="text-zinc-400">REST</span>
            </div>
            <pre className="mt-4 overflow-x-auto font-mono text-xs leading-relaxed text-zinc-200">{`{
  "entityName": "Pearl Solar Trading WLL",
  "contractType": "Murabaha",
  "overdueAmountQAR": 29500,
  "overdueDays": 11,
  "preferredLang": "ar"
}`}</pre>
          </div>

          <div className="overflow-hidden rounded-2xl bg-[#0c1a16] p-6 text-zinc-100 shadow-sm">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#e6c47a]">
              <span>POST /api/v1/mcp</span>
              <span className="text-zinc-400">JSON-RPC 2.0</span>
            </div>
            <pre className="mt-4 overflow-x-auto font-mono text-xs leading-relaxed text-zinc-200">{`{
  "method": "tools/call",
  "params": {
    "name": "propose_restructure",
    "arguments": { "overdueAmountQAR": 42500, "months": 3 }
  }
}`}</pre>
          </div>
        </div>
      </section>

      {/* Transparent Pricing (Audun-style zero fixed fees) */}
      <section id="pricing" className="border-y border-black/[0.06] bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">Pricing</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0c1a16] sm:text-4xl">
              No fixed costs to get started.
            </h2>
            <p className="mt-2 text-sm text-[#4f5f59] sm:text-base">
              Run a controlled 30-day pilot with zero upfront software licensing. Revenue aligns strictly with recovered principal—never late penalties or Gharamah.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { label: "Setup fee", value: "QAR 0", desc: "Connect your ledger or upload a pilot batch of overdue invoices at no cost." },
              { label: "Subscription fee", value: "QAR 0", desc: "No recurring seat fee while we prove recovery lift and DSO reduction together." },
              { label: "Per-case submission", value: "QAR 0", desc: "Submit Murabaha, Ijarah, or B2B trade claims freely—pay only on results." },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-black/[0.07] bg-[#fafbf9] p-6">
                <div className="text-xs font-medium text-[#5a6963]">{item.label}</div>
                <div className="mt-2 text-3xl font-semibold tracking-tight text-[#0c1a16]">{item.value}</div>
                <p className="mt-2 text-sm leading-relaxed text-[#52625c]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <h2 className="text-center text-2xl font-semibold tracking-tight text-[#0c1a16] sm:text-3xl">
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
                className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-black/[0.06] bg-white px-4 py-6 text-center"
              >
                <Icon className="h-5 w-5 text-emerald-800" />
                <span className="text-xs font-medium text-[#2c3c36]">{ind.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div className="rounded-3xl bg-[#0c1a16] px-6 py-14 text-center text-white sm:px-12">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
            <Lock className="h-5 w-5" />
          </div>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Recover cash flow without compromising Shariah.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-300 sm:text-base">
            Launching pilots in Doha, Qatar and expanding across WANA. Book a 20-minute walkthrough or explore the interactive console right now.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={openDemo}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-[#0c1a16] transition hover:bg-emerald-300"
            >
              Book a demo <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Open live sandbox
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/[0.06] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-xs text-[#64736d] sm:px-8">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#0c1a16]">Qistos</span>
            <span>·</span>
            <span>Shariah-Compliant Receivables &amp; Restructuring</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/demo" className="hover:text-[#0c1a16]">Interactive Sandbox</Link>
            <a href="#developers" className="hover:text-[#0c1a16]">API &amp; MCP</a>
            <button onClick={openDemo} className="hover:text-[#0c1a16]">Book a demo</button>
            <span>Doha, Qatar</span>
          </div>
        </div>
      </footer>

      {/* Book a Demo Modal */}
      {demoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c1a16]/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-3xl border border-black/10 bg-white p-6 shadow-2xl sm:p-7">
            <button
              onClick={() => setDemoOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-1.5 text-[#5b6a64] transition hover:bg-black/5 hover:text-[#0c1a16]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
              Qistos Demo
            </div>
            <h3 className="mt-1 text-xl font-semibold text-[#0c1a16]">Book a walkthrough</h3>
            <p className="mt-1 text-xs text-[#596862]">
              See how Qistos plugs into your Murabaha or B2B receivables workflow in 20 minutes.
            </p>

            {submittedMsg ? (
              <div className="mt-6 rounded-2xl border border-emerald-700/20 bg-emerald-50 p-5 text-center">
                <CheckCircle2 className="mx-auto h-7 w-7 text-emerald-700" />
                <p className="mt-2 text-sm font-medium text-emerald-950">{submittedMsg}</p>
                <div className="mt-4 flex justify-center gap-2">
                  <Link
                    href="/demo"
                    className="rounded-full bg-[#0c1a16] px-4 py-2 text-xs font-semibold text-white"
                  >
                    Explore live console
                  </Link>
                  <button
                    onClick={() => setDemoOpen(false)}
                    className="rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-medium text-[#0c1a16]"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookDemo} className="mt-5 space-y-3.5 text-xs">
                <div>
                  <label className="font-medium text-[#2c3c36]">Full name</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Khalid Al-Mansoori"
                    className="mt-1 w-full rounded-xl border border-black/15 bg-[#fafbf9] px-3.5 py-2.5 text-sm text-[#0c1a16] focus:border-emerald-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-medium text-[#2c3c36]">Work email</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="khalid@company.qa"
                    className="mt-1 w-full rounded-xl border border-black/15 bg-[#fafbf9] px-3.5 py-2.5 text-sm text-[#0c1a16] focus:border-emerald-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-medium text-[#2c3c36]">Institution / Company</label>
                  <input
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Al-Noor Finance WLL"
                    className="mt-1 w-full rounded-xl border border-black/15 bg-[#fafbf9] px-3.5 py-2.5 text-sm text-[#0c1a16] focus:border-emerald-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-medium text-[#2c3c36]">Portfolio focus</label>
                  <select
                    value={portfolioType}
                    onChange={(e) => setPortfolioType(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-black/15 bg-[#fafbf9] px-3.5 py-2.5 text-sm text-[#0c1a16] focus:border-emerald-700 focus:outline-none"
                  >
                    <option>Murabaha SME Lending</option>
                    <option>Islamic Bank Retail / Auto</option>
                    <option>Ijarah Leasing</option>
                    <option>Halal B2B Trade Credit</option>
                    <option>Islamic Microfinance</option>
                  </select>
                </div>
                <div>
                  <label className="font-medium text-[#2c3c36]">Notes (optional)</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Monthly overdue volume or ERP stack..."
                    className="mt-1 w-full rounded-xl border border-black/15 bg-[#fafbf9] px-3.5 py-2 text-sm text-[#0c1a16] focus:border-emerald-700 focus:outline-none"
                  />
                </div>

                {formError && <p className="text-xs text-rose-600">{formError}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-[#0c1a16] py-3 text-sm font-semibold text-white transition hover:bg-[#173028] disabled:opacity-50"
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
