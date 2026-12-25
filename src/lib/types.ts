export type ContractType = "Murabaha" | "Ijarah" | "Istisna'" | "Halal B2B Trade";

export type CaseStatus =
  | "early_drift"
  | "awaiting_approval"
  | "outreach_active"
  | "restructured"
  | "hardship_deferred"
  | "escalated_mumatil"
  | "resolved";

export type ShariahClassification =
  | "standard_receivable"
  | "genuine_hardship"
  | "suspected_mumatil"
  | "dispute_review";

export type Channel = "WhatsApp" | "SMS" | "Email" | "Voice AI";

export interface Installment {
  number: number;
  dueDate: string;
  amountQAR: number;
  status: "paid" | "overdue" | "scheduled" | "deferred";
}

export interface OutreachMessage {
  id: string;
  sender: "qistos_agent" | "debtor" | "human_caseworker";
  channel: Channel;
  timestamp: string;
  textEn: string;
  textAr: string;
  intentTag?: string;
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  fiqhRef: string;
  prevHash: string;
  hash: string;
}

export interface ReceivableCase {
  id: string;
  entityName: string;
  entityNameAr: string;
  sector: string;
  city: string;
  contactName: string;
  contactPhone: string;
  preferredLang: "ar" | "en";
  contractType: ContractType;
  contractRef: string;
  principalQAR: number;
  lockedProfitQAR: number;
  overdueAmountQAR: number;
  overdueDays: number;
  tenureMonths: number;
  priorDefaults: number;
  status: CaseStatus;
  classification: ShariahClassification;
  signals: string[];
  dsoImpactDays: number;
  taWidHDirectCostQAR: number;
  gharamahSegregatedQAR: number;
  channel: Channel;
  lastUpdated: string;
  installments: Installment[];
  messages: OutreachMessage[];
  auditTrail: AuditEvent[];
}

export type ActionType =
  | "propose_restructure"
  | "grant_inzar_deferral"
  | "escalate_mumatil"
  | "switch_channel_whatsapp"
  | "route_gharamah_charity";

export type ActionStatus = "pending" | "approved" | "rejected";

export interface AgentAction {
  id: string;
  caseId: string;
  entityName: string;
  contractType: ContractType;
  type: ActionType;
  title: string;
  signalSummary: string;
  proposedMitigation: string;
  fiqhReference: string;
  amountAtStakeQAR: number;
  blastRadius: "Low" | "Medium" | "High";
  confidence: number;
  status: ActionStatus;
  createdAt: string;
  decidedAt?: string;
  decidedBy?: string;
  messagePreviewEn: string;
  messagePreviewAr: string;
  restructureMonths?: number;
}

export interface CharityLedgerEntry {
  id: string;
  caseId: string;
  entityName: string;
  contractRef: string;
  date: string;
  totalLateChargeQAR: number;
  tawidhActualCostQAR: number;
  gharamahToCharityQAR: number;
  beneficiary: string;
  status: "Disbursed" | "Escrowed" | "Waived (Hardship)";
  fiqhRef: string;
}

export interface PortfolioKPIs {
  totalOverdueQAR: number;
  recoveredThisCycleQAR: number;
  avgDsoReductionDays: number;
  pendingApprovals: number;
  hardshipProtectedCount: number;
  mumatilEscalatedCount: number;
  totalTawidhCostQAR: number;
  totalGharamahCharityQAR: number;
  ribaBlockedQAR: number;
}

export interface WorkspaceState {
  cases: ReceivableCase[];
  actions: AgentAction[];
  charityLedger: CharityLedgerEntry[];
  kpis: PortfolioKPIs;
}
