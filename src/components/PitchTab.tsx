"use client";

import { Compass, Rocket, ShieldCheck, Target, Users, Globe } from "lucide-react";

export function PitchTab() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-emerald-950/40 via-zinc-900/70 to-zinc-950 p-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d9ae59]/30 bg-[#d9ae59]/10 px-3 py-1 text-[11px] font-medium text-[#f3dfb0]">
          <Rocket className="h-3.5 w-3.5" /> QSTP Accelerate — FinTech Track Brief
        </div>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white">
          Qistos <span className="font-arabic text-emerald-400">قسط</span> — Shariah-Compliant Receivables &amp; Restructuring Layer
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-300">
          Think <span className="text-white font-medium">Audun</span> (YC&apos;s AI-native accounts-receivable recovery engine), purpose-built for Islamic banks, Murabaha SME lenders, and WANA B2B suppliers. Zero compounding riba. Zero custody licensing drag. Arabic-first WhatsApp negotiation with mandatory human sign-off.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5">
          <Target className="h-5 w-5 text-emerald-400" />
          <h3 className="mt-3 text-sm font-semibold text-white">Why It Wins in Doha</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
            Conventional collections break under Islamic finance laws (no compounding late interest, mandatory respite for hardship, charity-routed penalties). Qistos ships as a B2B SaaS + MCP layer under the lender&apos;s existing license—zero custody friction.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5">
          <Compass className="h-5 w-5 text-[#d9ae59]" />
          <h3 className="mt-3 text-sm font-semibold text-white">30-Day Sprint Pilot KPIs</h3>
          <ul className="mt-1.5 space-y-1.5 text-xs text-zinc-300">
            <li>• 1 design partner (Murabaha SME lender / B2B supplier)</li>
            <li>• 50–100 overdue invoices ingested via Claims API</li>
            <li>• Target: 6–10 day DSO reduction via Arabic WhatsApp</li>
            <li>• 100% Shariah audit trace (0% riba booked as revenue)</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5">
          <Users className="h-5 w-5 text-sky-400" />
          <h3 className="mt-3 text-sm font-semibold text-white">Commercial Model</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
            Mirroring Audun&apos;s low-friction adoption: <strong className="text-zinc-200">zero fixed setup fees</strong> during pilot, transitioning to either a success-aligned recovery fee (on recovered principal only, never penalties) or flat B2B workflow SaaS tier for Islamic banks.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
            <ShieldCheck className="h-4 w-4 text-emerald-400" /> Built-In Shariah Guardrails
          </h3>
          <div className="mt-3 space-y-2 text-xs text-zinc-300">
            <div className="rounded-xl border border-white/5 bg-zinc-950/60 p-3">
              <strong className="text-emerald-300">AAOIFI SS No. 8 §5/6:</strong> Rescheduling overdue Murabaha debt locks the original price—compounding interest is structurally blocked in code.
            </div>
            <div className="rounded-xl border border-white/5 bg-zinc-950/60 p-3">
              <strong className="text-indigo-300">Qur&apos;an 2:280 / SS No. 3 §2/1/2:</strong> Genuine hardship triggers automated pause and human-approved <em>Inzar ila Maysarah</em> respite.
            </div>
            <div className="rounded-xl border border-white/5 bg-zinc-950/60 p-3">
              <strong className="text-[#e6c47a]">SS No. 3 §2/1/8:</strong> <em>Ta&apos;widh</em> is capped at actual direct cost; <em>Gharamah</em> deterrent penalties route strictly to a segregated charity ledger.
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
            <Globe className="h-4 w-4 text-[#d9ae59]" /> Roadmap: Doha → WANA
          </h3>
          <div className="mt-3 space-y-3 text-xs">
            <div className="flex gap-3">
              <span className="font-mono text-emerald-400 shrink-0">M1</span>
              <p className="text-zinc-300">QSTP 30-day Sprint: Live WhatsApp Business API + bilingual EN/AR voice &amp; ledger sync pilot with 1 Doha partner.</p>
            </div>
            <div className="flex gap-3">
              <span className="font-mono text-emerald-400 shrink-0">M2–M4</span>
              <p className="text-zinc-300">QDB ecosystem integration, ERP connectors (Odoo, Zoho Books, Tally), and Shariah Supervisory Board export pack.</p>
            </div>
            <div className="flex gap-3">
              <span className="font-mono text-emerald-400 shrink-0">M5–M12</span>
              <p className="text-zinc-300">Expand to Saudi Arabia, UAE, and Kuwait Islamic SME financing &amp; Halal BNPL portfolios via Claims API + MCP.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
