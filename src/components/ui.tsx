import type { CaseStatus, ShariahClassification } from "@/lib/types";

export function formatQAR(value: number): string {
  return `QAR ${Math.round(value).toLocaleString("en-US")}`;
}

export function StatusBadge({ status }: { status: CaseStatus }) {
  const map: Record<CaseStatus, { label: string; cls: string }> = {
    early_drift: {
      label: "Early drift",
      cls: "bg-slate-100 text-slate-700 border-slate-200",
    },
    awaiting_approval: {
      label: "Needs review",
      cls: "bg-amber-50 text-amber-800 border-amber-200",
    },
    outreach_active: {
      label: "Outreach active",
      cls: "bg-emerald-50 text-emerald-800 border-emerald-200",
    },
    restructured: {
      label: "Restructured",
      cls: "bg-teal-50 text-teal-800 border-teal-200",
    },
    hardship_deferred: {
      label: "Inzar respite",
      cls: "bg-indigo-50 text-indigo-800 border-indigo-200",
    },
    escalated_mumatil: {
      label: "Urgent review",
      cls: "bg-[#101820] text-white border-[#101820]",
    },
    resolved: {
      label: "Resolved",
      cls: "bg-emerald-50 text-emerald-800 border-emerald-200",
    },
  };
  const cfg = map[status];
  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${cfg.cls}`}>
      {cfg.label}
    </span>
  );
}

export function ClassificationBadge({ clsType }: { clsType: ShariahClassification }) {
  const map: Record<ShariahClassification, { label: string; cls: string }> = {
    standard_receivable: {
      label: "Standard",
      cls: "bg-slate-100 text-slate-600 border-slate-200",
    },
    genuine_hardship: {
      label: "Genuine hardship",
      cls: "bg-indigo-50 text-indigo-700 border-indigo-200",
    },
    suspected_mumatil: {
      label: "Suspected Mumatil",
      cls: "bg-rose-50 text-rose-700 border-rose-200",
    },
    dispute_review: {
      label: "Dispute review",
      cls: "bg-amber-50 text-amber-700 border-amber-200",
    },
  };
  const cfg = map[clsType];
  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${cfg.cls}`}>
      {cfg.label}
    </span>
  );
}

export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}
