import type { CaseStatus, ShariahClassification } from "@/lib/types";

export function formatQAR(value: number): string {
  return `QAR ${Math.round(value).toLocaleString("en-US")}`;
}

export function StatusBadge({ status }: { status: CaseStatus }) {
  const map: Record<CaseStatus, { label: string; cls: string }> = {
    early_drift: {
      label: "Early Drift",
      cls: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    },
    awaiting_approval: {
      label: "Awaiting Approval",
      cls: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    },
    outreach_active: {
      label: "Outreach Active",
      cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    },
    restructured: {
      label: "Restructured (0% Riba)",
      cls: "bg-teal-500/15 text-teal-300 border-teal-500/30",
    },
    hardship_deferred: {
      label: "Inzar Respite",
      cls: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
    },
    escalated_mumatil: {
      label: "Mumatil Review",
      cls: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    },
    resolved: {
      label: "Resolved",
      cls: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
    },
  };
  const cfg = map[status];
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${cfg.cls}`}>
      {cfg.label}
    </span>
  );
}

export function ClassificationBadge({ clsType }: { clsType: ShariahClassification }) {
  const map: Record<ShariahClassification, { label: string; cls: string }> = {
    standard_receivable: {
      label: "Standard",
      cls: "bg-zinc-800 text-zinc-300 border-zinc-700",
    },
    genuine_hardship: {
      label: "Genuine Hardship (Inzar)",
      cls: "bg-indigo-500/10 text-indigo-300 border-indigo-500/25",
    },
    suspected_mumatil: {
      label: "Suspected Mumatil",
      cls: "bg-rose-500/10 text-rose-300 border-rose-500/25",
    },
    dispute_review: {
      label: "Dispute Review",
      cls: "bg-amber-500/10 text-amber-300 border-amber-500/25",
    },
  };
  const cfg = map[clsType];
  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${cfg.cls}`}>
      {cfg.label}
    </span>
  );
}
