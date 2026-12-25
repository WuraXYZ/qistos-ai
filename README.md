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

## Workspace access

- The public `/demo` remains a synthetic demo. `/workspace` is a separate, Clerk-protected area, and organization data is scoped to the active Clerk organization.
- Clerk Organizations are enabled on the Qistos Workspace development instance with organization membership required. The **Alamz Tech LTD** organization is created and the signed-in account is its administrator. Invite additional members from the Clerk Dashboard.
- The Qistos Workspace Clerk development instance supports invite-only access, Google, and email/password. There is no public registration. The sign-in and invitation pages use Clerk's prebuilt authentication components.
- Workspace records are stored separately in MongoDB Atlas and are never seeded from the public demo. Each organization has its own snapshot document; workspace API routes require an authenticated user and active organization.
- The pilot stores each organization's current state in one MongoDB document. It is a bounded pilot implementation, not a high-volume production data model; normalize records and define migration/retention strategy before scaling.
- The workspace's Atlas Free connection is intended for a synthetic-data pilot only. Atlas Free does not provide dependable production backups. Do not enter real debtor, customer, personal, or financial data until the production database tier, backups, network restrictions, access controls, and operational requirements are in place.
- An Atlas project/cluster has not been provisioned yet. To connect one, create an Atlas Free cluster, create a database user with access only to the Qistos database, allow the app's network source, and set `MONGODB_URI` and (optionally) `MONGODB_DB` in `.env.local`. Never commit connection strings. For local development, allow only your current IP; for Vercel, use a fixed egress/network option rather than opening Atlas to all IP addresses.
- Copy `.env.example` to `.env.local` and fill in Clerk and MongoDB values. `.env.local` is ignored by Git. Without `MONGODB_URI`, `/workspace` displays a configuration notice instead of falling back to demo data.
- The [GitHub Student Developer Pack](https://education.github.com/pack) currently lists a free Clerk Pro plan for students.
- For Vercel, add `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` from the production Clerk instance to the project environment variables. Production Google sign-in also requires production OAuth credentials in Clerk. A production Clerk instance has not been configured yet.
- Add the MongoDB connection settings to Vercel's server-side environment variables before deploying the Workspace. Do not use the Atlas development cluster or Atlas Free for real financial data.

## API Endpoints

- `GET /api/workspace/state` — Authenticated, active-organization workspace snapshot
- `GET/POST /api/workspace/claims` — List or create cases in the active organization's pilot data
- `POST /api/workspace/cases/[id]/simulate` — Simulate a debtor reply within the active organization
- `POST /api/workspace/actions/[id]/decide` — Approve or reject an action within the active organization
- `GET/POST /api/workspace/mcp` — Organization-scoped MCP tools
- `GET /api/v1/state` — Full workspace snapshot (cases, actions, charity ledger, KPIs)
- `GET /api/v1/claims` — List all receivables cases
- `POST /api/v1/claims` — Ingest a new claim and queue an approval-gated outreach action
- `POST /api/v1/cases/[id]/simulate` — Simulate a debtor EN/AR reply and trigger AI triage
- `POST /api/v1/actions/[id]/decide` — Approve or reject a gated agent action
- `GET / POST /api/v1/mcp` — MCP Server discovery & JSON-RPC 2.0 tool execution

## Deploy

Ready for 1-click deployment on **Vercel** with a custom domain (e.g., via the GitHub Student Developer Pack).

> Note: Public demo APIs continue to use synthetic Qatari SME data in an in-memory store. Workspace APIs use MongoDB and organization-scoped persistent state; configure a database before testing workspace operations.
