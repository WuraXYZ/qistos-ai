# Qistos قسطاس — Shariah-Compliant Receivables & Restructuring Agent

An MVP-ready B2B Islamic FinTech platform built for **QSTP Accelerate (FinTech Track)** — applying the AI-native receivables & approval-gated agent pattern to **Murabaha**, **Ijarah**, **Istisna'**, and **Halal B2B trade** portfolios across Qatar & WANA.

## Core Capabilities

1. **Executive Portfolio Overview**
   - Live QAR KPIs: overdue portfolio, recovered value, average DSO reduction, pending human approvals, *Inzar* hardship cases protected, and *Gharamah* segregated to charity.
   - Visual signal-to-resolution pipeline.

2. **Approval-Gated "Qistos Agent" Queue**
   - Every restructuring offer, *Inzar ila Maysarah* respite, *Mumatil* (willful delay) escalation, or charity disbursement requires explicit human **Approve / Reject** sign-off before contacting the customer.
   - Every decision appends to a SHA-256 hash-chained audit trail with exact AAOIFI / *fiqh* references.

3. **Bilingual Arabic/English (RTL) WhatsApp Negotiation & Reply Triage**
   - Full EN / AR (`dir="rtl"`) conversation view per case.
   - Interactive debtor reply simulator: classifies replies into **Genuine Hardship (*Inzar*)**, **Installment Reset Request**, **Commercial Dispute**, or **Suspected *Mumatil*** and queues a gated action automatically.

4. **Shariah Guardrails & Charity Ledger**
   - Interactive **Zero-Riba Restructuring vs. Conventional Compounding (24% APR)** calculator.
   - Segregated *Ta'widh* (actual direct cost capped) vs. *Gharamah* (routed strictly to charity escrow/disbursement).

5. **Developer Surface: Claims API & MCP Server**
   - `GET/POST /api/v1/claims` — Live claim ingestion sandbox that pushes straight into the portfolio and approval queue.
   - `POST /api/v1/mcp` — JSON-RPC 2.0 MCP server exposing `list_cases`, `create_claim`, `propose_restructure`, and `check_shariah_guardrails`.

## Quickstart (Localhost)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API Endpoints

- `GET /api/v1/state` — Full workspace snapshot (cases, actions, charity ledger, KPIs)
- `GET /api/v1/claims` — List all receivables cases
- `POST /api/v1/claims` — Ingest a new claim and queue an approval-gated outreach action
- `POST /api/v1/cases/[id]/simulate` — Simulate a debtor EN/AR reply and trigger AI triage
- `POST /api/v1/actions/[id]/decide` — Approve or reject a gated agent action
- `GET / POST /api/v1/mcp` — MCP Server discovery & JSON-RPC 2.0 tool execution

## Deploy

Ready for 1-click deployment on **Vercel** with a custom domain (e.g., via the GitHub Student Developer Pack).

> Note: Demo uses synthetic Qatari SME receivables data and an in-memory server store for instant zero-config local and preview deployment.
