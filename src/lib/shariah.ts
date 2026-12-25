import { createHash } from "crypto";
import type { Installment, ShariahClassification, ActionType } from "./types";

export function sha256Short(input: string): string {
  return createHash("sha256").update(input).digest("hex").slice(0, 16);
}

export function computeAuditHash(prevHash: string, actor: string, action: string, timestamp: string): string {
  return sha256Short(`${prevHash}|${actor}|${action}|${timestamp}`);
}

/**
 * Generates a strictly non-compounding, zero-riba installment schedule.
 * Under AAOIFI SS No. 8 (Murabaha), locked price cannot increase due to rescheduling.
 */
export function buildZeroRibaSchedule(
  overdueAmountQAR: number,
  months: number,
  startDate: Date = new Date()
): Installment[] {
  const safeMonths = Math.max(1, Math.min(12, Math.floor(months)));
  const base = Math.floor((overdueAmountQAR / safeMonths) * 100) / 100;
  const remainder = Math.round((overdueAmountQAR - base * safeMonths) * 100) / 100;

  return Array.from({ length: safeMonths }, (_, i) => {
    const due = new Date(startDate);
    due.setMonth(due.getMonth() + i + 1);
    return {
      number: i + 1,
      dueDate: due.toISOString().slice(0, 10),
      amountQAR: i === safeMonths - 1 ? Math.round((base + remainder) * 100) / 100 : base,
      status: "scheduled" as const,
    };
  });
}

/**
 * Compares conventional compounding late-fee collection against Qistos Shariah-compliant recovery.
 * Conventional model applies compounding monthly penalty (e.g. 2.5%/mo + admin fee).
 * Qistos model strictly caps Ta'widh at actual direct cost; Gharamah is 0% revenue (routed to charity).
 */
export function compareRecoveryModels(amountQAR: number, monthsDelayed: number, annualCompoundingPct = 24) {
  const monthlyRate = annualCompoundingPct / 100 / 12;
  const conventionalTotal = Math.round(amountQAR * Math.pow(1 + monthlyRate, monthsDelayed));
  const conventionalInterestPenalty = conventionalTotal - amountQAR;

  const actualDirectCostQAR = Math.min(120, Math.round(35 + monthsDelayed * 10));
  const deterrentGharamahQAR = Math.round(amountQAR * 0.01 * Math.min(monthsDelayed, 3));

  return {
    principalLockedQAR: amountQAR,
    conventionalTotal,
    conventionalInterestPenalty,
    qistosDebtorOwesBankQAR: amountQAR + actualDirectCostQAR,
    qistosTawidhActualCostQAR: actualDirectCostQAR,
    qistosGharamahCharityQAR: deterrentGharamahQAR,
    ribaPreventedQAR: conventionalInterestPenalty,
  };
}

export interface ReplyClassification {
  classification: ShariahClassification;
  intentTag: string;
  recommendedAction: ActionType;
  fiqhReference: string;
  confidence: number;
  summary: string;
  replyEn: string;
  replyAr: string;
  restructureMonths?: number;
}

export function classifyDebtorReply(text: string, entityName: string, overdueAmountQAR: number): ReplyClassification {
  const lower = text.toLowerCase();

  const isHardship =
    /delay|shipment|hospital|flood|loss|struggl|hardship|crisis|can't pay|cannot pay|تأخير|ظرف|خسارة|صعب|شحنة|لا أستطيع|تأخر/.test(
      lower
    );
  const isInstallment =
    /split|installment|plan|months|reschedul|next week|part|تقسيط|أقساط|خطة|شهر|جدولة|تجزئة/.test(lower);
  const isDispute =
    /wrong|invoice|error|never received|dispute|damaged|defect|خطأ|فاتورة|لم أستلم|نزاع|تالف/.test(lower);

  if (isDispute) {
    return {
      classification: "dispute_review",
      intentTag: "Commercial Dispute",
      recommendedAction: "grant_inzar_deferral",
      fiqhReference: "AAOIFI SS No. 8 §3/1 — Asset Delivery & Contractual Validity",
      confidence: 0.91,
      summary: `${entityName} raised a delivery or invoice discrepancy. Automated collection must pause immediately pending document reconciliation.`,
      replyEn: `Thank you for flagging this. We have paused all payment reminders while our team verifies the delivery note and Murabaha invoice. A caseworker will contact you within 24 hours.`,
      replyAr: `شكراً لإبلاغنا. لقد قمنا بإيقاف جميع تذكيرات السداد مؤقتاً ريثما يتحقق فريقنا من سند التسليم وفاتورة المرابحة. سيتواصل معك مسؤول الملف خلال 24 ساعة.`,
    };
  }

  if (isHardship) {
    return {
      classification: "genuine_hardship",
      intentTag: "Genuine Hardship (Inzar)",
      recommendedAction: "grant_inzar_deferral",
      fiqhReference: "Qur'an 2:280 / AAOIFI SS No. 3 §2/1/2 — Obligation of Respite (Inzar ila Maysarah)",
      confidence: 0.94,
      summary: `${entityName} indicates temporary cash-flow hardship. Shariah mandates granting respite without compounding penalties or pressure tactics.`,
      replyEn: `We understand your current situation. In accordance with our ethical financing principles, we are requesting a 30-day respite with zero late-interest charges. Our team will confirm your updated schedule shortly.`,
      replyAr: `نقدّر ظرفكم الحالي. ووفقاً لمبادئ التمويل الشرعي، نقترح منحكم مهلة إضافية لمدة 30 يوماً دون أي فوائد أو غرامات تأخير مركبة. سيؤكد فريقنا الجدول المحدّث قريباً.`,
      restructureMonths: 4,
    };
  }

  if (isInstallment) {
    const perMonth = Math.round(overdueAmountQAR / 3);
    return {
      classification: "standard_receivable",
      intentTag: "Installment Reset Request",
      recommendedAction: "propose_restructure",
      fiqhReference: "AAOIFI SS No. 8 §5/6 — Zero-Riba Rescheduling",
      confidence: 0.96,
      summary: `${entityName} proactively requested a structured 3-month split (~QAR ${perMonth.toLocaleString()}/mo) with locked original price and zero compounding fees.`,
      replyEn: `We appreciate your proactive outreach. We have prepared a zero-riba 3-month installment plan of ~QAR ${perMonth.toLocaleString()}/month with no penalty increase. Pending officer approval, your payment link will follow.`,
      replyAr: `نقدّر تواصلكم المبادر. قمنا بإعداد خطة تقسيط خالية من الربا لمدة 3 أشهر بقيمة تقريبية ${perMonth.toLocaleString()} ر.ق شهرياً دون أي زيادة في المبلغ. سنرسل رابط السداد فور اعتماد المسؤول.`,
      restructureMonths: 3,
    };
  }

  return {
    classification: "suspected_mumatil",
    intentTag: "Unresolved / Follow-up Needed",
    recommendedAction: "escalate_mumatil",
    fiqhReference: "AAOIFI SS No. 3 §2/1/1 — Procrastinating Debtor (Mumatil) Review",
    confidence: 0.72,
    summary: `${entityName} sent an ambiguous response without a concrete payment commitment. Routing to human caseworker with full context to assess capacity vs. willingness.`,
    replyEn: `Thank you for replying. A dedicated relationship specialist will review your account and reach out shortly to agree on a fair, transparent resolution.`,
    replyAr: `شكراً لردكم. سيقوم أخصائي متابعة الحسابات بمراجعة ملفكم والتواصل معكم قريباً للاتفاق على حل عادل وشفاف.`,
  };
}
