import type {
  AgentAction,
  CharityLedgerEntry,
  ContractType,
  PortfolioKPIs,
  ReceivableCase,
  WorkspaceState,
} from "./types";
import { INITIAL_ACTIONS, INITIAL_CASES, INITIAL_CHARITY_LEDGER } from "./seed";
import { buildZeroRibaSchedule, classifyDebtorReply, computeAuditHash } from "./shariah";

export interface InternalStore {
  cases: ReceivableCase[];
  actions: AgentAction[];
  charityLedger: CharityLedgerEntry[];
  recoveredBonusQAR: number;
}

const globalForQistos = globalThis as unknown as { __qistosStore?: InternalStore };

export function createEmptyStore(): InternalStore {
  return {
    cases: [],
    actions: [],
    charityLedger: [],
    recoveredBonusQAR: 0,
  };
}

function getStore(): InternalStore {
  if (!globalForQistos.__qistosStore) {
    globalForQistos.__qistosStore = {
      cases: structuredClone(INITIAL_CASES),
      actions: structuredClone(INITIAL_ACTIONS),
      charityLedger: structuredClone(INITIAL_CHARITY_LEDGER),
      recoveredBonusQAR: 35000 + 84500, // Resolved this cycle seed (QAR 119,500)
    };
  }
  return globalForQistos.__qistosStore;
}

function computeKPIs(store: InternalStore): PortfolioKPIs {
  const activeCases = store.cases.filter((c) => c.status !== "resolved");
  const totalOverdueQAR = activeCases.reduce((sum, c) => sum + c.overdueAmountQAR, 0);
  const pendingApprovals = store.actions.filter((a) => a.status === "pending").length;
  const hardshipProtectedCount = store.cases.filter((c) => c.classification === "genuine_hardship").length;
  const mumatilEscalatedCount = store.cases.filter((c) => c.status === "escalated_mumatil").length;
  const totalTawidhCostQAR = store.charityLedger.reduce((sum, e) => sum + e.tawidhActualCostQAR, 0);
  const totalGharamahCharityQAR = store.charityLedger.reduce((sum, e) => sum + e.gharamahToCharityQAR, 0);
  const avgDsoReductionDays =
    store.cases.length > 0
      ? Number((store.cases.reduce((sum, c) => sum + c.dsoImpactDays, 0) / store.cases.length).toFixed(1))
      : 0;
  // Illustrative riba avoided vs 24% APR conventional compounding across portfolio
  const ribaBlockedQAR = Math.round(totalOverdueQAR * 0.085);

  return {
    totalOverdueQAR,
    recoveredThisCycleQAR: store.recoveredBonusQAR,
    avgDsoReductionDays,
    pendingApprovals,
    hardshipProtectedCount,
    mumatilEscalatedCount,
    totalTawidhCostQAR,
    totalGharamahCharityQAR,
    ribaBlockedQAR,
  };
}

export function getWorkspaceState(store = getStore()): WorkspaceState {
  return {
    cases: store.cases,
    actions: store.actions,
    charityLedger: store.charityLedger,
    kpis: computeKPIs(store),
  };
}

export function createClaim(input: {
  entityName: string;
  entityNameAr?: string;
  contractType?: ContractType;
  overdueAmountQAR: number;
  overdueDays?: number;
  preferredLang?: "ar" | "en";
  city?: string;
  contactName?: string;
}, store = getStore()) {
  const idNum = 1070 + store.cases.length;
  const id = `CASE-QA-${idNum}`;
  const contractRef = `MRB-2026-${idNum}`;
  const now = new Date().toISOString();
  const prevHash = "GENESIS_QISTOS_0000";
  const hash = computeAuditHash(prevHash, "Claims API", `Ingested claim ${contractRef}`, now);

  const newCase: ReceivableCase = {
    id,
    entityName: input.entityName,
    entityNameAr: input.entityNameAr || input.entityName,
    sector: "SME Commercial",
    city: input.city || "Doha",
    contactName: input.contactName || "Finance Officer",
    contactPhone: "+974 5500 0000",
    preferredLang: input.preferredLang || "en",
    contractType: input.contractType || "Murabaha",
    contractRef,
    principalQAR: Math.round(input.overdueAmountQAR * 3.5),
    lockedProfitQAR: Math.round(input.overdueAmountQAR * 0.25),
    overdueAmountQAR: input.overdueAmountQAR,
    overdueDays: input.overdueDays ?? 12,
    tenureMonths: 12,
    priorDefaults: 0,
    status: "awaiting_approval",
    classification: "standard_receivable",
    signals: ["Ingested via Claims API", `${input.overdueDays ?? 12}-day drift detected`, "Zero-riba check passed"],
    dsoImpactDays: 4.2,
    taWidHDirectCostQAR: 35,
    gharamahSegregatedQAR: 0,
    channel: "WhatsApp",
    lastUpdated: now,
    installments: [
      {
        number: 1,
        dueDate: new Date(Date.now() - (input.overdueDays ?? 12) * 86400000).toISOString().slice(0, 10),
        amountQAR: input.overdueAmountQAR,
        status: "overdue",
      },
    ],
    messages: [
      {
        id: `msg-${Date.now()}`,
        sender: "qistos_agent",
        channel: "WhatsApp",
        timestamp: now.slice(0, 16).replace("T", " "),
        textEn: `Claim ${contractRef} ingested. Qistos Agent queued an approval-gated outreach proposal before contacting ${input.entityName}.`,
        textAr: `تم إدراج المطالبة ${contractRef}. أضاف وكيل قسط اقتراح تواصل بانتظار الاعتماد البشري قبل مراسلة ${input.entityNameAr || input.entityName}.`,
      },
    ],
    auditTrail: [
      {
        id: `aud-${Date.now()}`,
        timestamp: now.slice(0, 16).replace("T", " "),
        actor: "Claims API",
        action: `Created ${input.contractType || "Murabaha"} claim for QAR ${input.overdueAmountQAR.toLocaleString()} (0% compounding riba enforced).`,
        fiqhRef: "AAOIFI SS No. 8",
        prevHash,
        hash,
      },
    ],
  };

  store.cases.unshift(newCase);

  const action: AgentAction = {
    id: `ACT-${905 + store.actions.length}`,
    caseId: id,
    entityName: newCase.entityName,
    contractType: newCase.contractType,
    type: "switch_channel_whatsapp",
    title: `Launch soft ${newCase.preferredLang === "ar" ? "Arabic" : "English"} WhatsApp outreach`,
    signalSummary: `New ${newCase.contractType} receivable (${contractRef}) ingested via API. ${newCase.overdueDays} days past due.`,
    proposedMitigation: `Send empathetic WhatsApp payment link with optional zero-riba 3-month split for QAR ${newCase.overdueAmountQAR.toLocaleString()}.`,
    fiqhReference: "AAOIFI SS No. 8 §5/1 — Cooperative Resolution",
    amountAtStakeQAR: newCase.overdueAmountQAR,
    blastRadius: "Low",
    confidence: 92,
    status: "pending",
    createdAt: now.slice(0, 16).replace("T", " "),
    restructureMonths: 3,
    messagePreviewEn: `Assalamu Alaikum — friendly reminder for ${contractRef} (QAR ${newCase.overdueAmountQAR.toLocaleString()}). Reply if you'd like a zero-riba installment split.`,
    messagePreviewAr: `السلام عليكم — تذكير ودي بالفاتورة ${contractRef} بقيمة ${newCase.overdueAmountQAR.toLocaleString()} ر.ق. يمكنكم الرد لطلب تقسيط مرن بدون ربا.`,
  };

  store.actions.unshift(action);

  return { case: newCase, queuedAction: action };
}

export function decideAction(
  actionId: string,
  decision: "approved" | "rejected",
  approver = "Hussein Alamutu (Ops Lead)",
  store = getStore()
) {
  const action = store.actions.find((a) => a.id === actionId);
  if (!action) return null;

  action.status = decision;
  action.decidedAt = new Date().toISOString().slice(0, 16).replace("T", " ");
  action.decidedBy = approver;

  const targetCase = store.cases.find((c) => c.id === action.caseId);
  if (targetCase) {
    const prevHash = targetCase.auditTrail[targetCase.auditTrail.length - 1]?.hash || "GENESIS_QISTOS_0000";
    const ts = action.decidedAt;
    const label = `${decision === "approved" ? "APPROVED" : "REJECTED"} ${action.id}: ${action.title}`;
    targetCase.auditTrail.push({
      id: `aud-${Date.now()}`,
      timestamp: ts,
      actor: approver,
      action: label,
      fiqhRef: action.fiqhReference,
      prevHash,
      hash: computeAuditHash(prevHash, approver, label, ts),
    });

    if (decision === "approved") {
      targetCase.lastUpdated = new Date().toISOString();
      targetCase.messages.push({
        id: `msg-${Date.now()}`,
        sender: "qistos_agent",
        channel: "WhatsApp",
        timestamp: ts,
        textEn: action.messagePreviewEn,
        textAr: action.messagePreviewAr,
        intentTag: "Approved Outreach",
      });

      if (action.type === "propose_restructure") {
        targetCase.status = "restructured";
        targetCase.installments = buildZeroRibaSchedule(
          targetCase.overdueAmountQAR,
          action.restructureMonths || 3
        );
        store.recoveredBonusQAR += Math.round(targetCase.overdueAmountQAR * 0.33);
      } else if (action.type === "grant_inzar_deferral") {
        targetCase.status = "hardship_deferred";
        targetCase.classification = "genuine_hardship";
      } else if (action.type === "escalate_mumatil") {
        targetCase.status = "escalated_mumatil";
        targetCase.classification = "suspected_mumatil";
      } else if (action.type === "switch_channel_whatsapp") {
        targetCase.status = "outreach_active";
        targetCase.channel = "WhatsApp";
      } else if (action.type === "route_gharamah_charity") {
        const entry = store.charityLedger.find((e) => e.caseId === targetCase.id && e.status === "Escrowed");
        if (entry) {
          entry.status = "Disbursed";
        }
      }
    }
  }

  return { action, case: targetCase, state: getWorkspaceState() };
}

export function simulateDebtorReply(
  caseId: string,
  text: string,
  lang: "en" | "ar",
  store = getStore()
) {
  const targetCase = store.cases.find((c) => c.id === caseId);
  if (!targetCase) return null;

  const ts = new Date().toISOString().slice(0, 16).replace("T", " ");
  const result = classifyDebtorReply(text, targetCase.entityName, targetCase.overdueAmountQAR);

  targetCase.classification = result.classification;
  targetCase.status = "awaiting_approval";
  targetCase.lastUpdated = new Date().toISOString();

  targetCase.messages.push({
    id: `msg-d-${Date.now()}`,
    sender: "debtor",
    channel: "WhatsApp",
    timestamp: ts,
    textEn: lang === "en" ? text : `[Arabic reply] ${text}`,
    textAr: lang === "ar" ? text : text,
    intentTag: result.intentTag,
  });

  const action: AgentAction = {
    id: `ACT-${910 + store.actions.length}`,
    caseId: targetCase.id,
    entityName: targetCase.entityName,
    contractType: targetCase.contractType,
    type: result.recommendedAction,
    title:
      result.recommendedAction === "grant_inzar_deferral"
        ? `Grant 30-day Inzar respite (zero penalty)`
        : result.recommendedAction === "propose_restructure"
          ? `Propose ${result.restructureMonths || 3}-month zero-riba split`
          : `Escalate to human caseworker review`,
    signalSummary: result.summary,
    proposedMitigation: result.replyEn,
    fiqhReference: result.fiqhReference,
    amountAtStakeQAR: targetCase.overdueAmountQAR,
    blastRadius: result.recommendedAction === "escalate_mumatil" ? "High" : "Low",
    confidence: Math.round(result.confidence * 100),
    status: "pending",
    createdAt: ts,
    restructureMonths: result.restructureMonths,
    messagePreviewEn: result.replyEn,
    messagePreviewAr: result.replyAr,
  };

  store.actions.unshift(action);

  const prevHash = targetCase.auditTrail[targetCase.auditTrail.length - 1]?.hash || "GENESIS_QISTOS_0000";
  const actionText = `Classified debtor reply as "${result.intentTag}" and queued ${action.id} for human sign-off.`;
  targetCase.auditTrail.push({
    id: `aud-${Date.now()}`,
    timestamp: ts,
    actor: "Qistos AI Classifier",
    action: actionText,
    fiqhRef: result.fiqhReference,
    prevHash,
    hash: computeAuditHash(prevHash, "Qistos AI Classifier", actionText, ts),
  });

  return { classification: result, queuedAction: action, state: getWorkspaceState() };
}
