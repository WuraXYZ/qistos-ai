import { NextRequest, NextResponse } from "next/server";
import { createClaim, getWorkspaceState } from "@/lib/store";
import { buildZeroRibaSchedule, compareRecoveryModels } from "@/lib/shariah";

const MCP_TOOLS = [
  {
    name: "list_cases",
    description: "List active Shariah-compliant receivables cases with status, classification, and QAR amounts.",
    inputSchema: {
      type: "object",
      properties: {
        status: { type: "string", description: "Optional filter (e.g., awaiting_approval, hardship_deferred, escalated_mumatil)." },
      },
    },
  },
  {
    name: "create_claim",
    description: "Ingest a single Murabaha, Ijarah, Istisna', or Halal B2B trade receivable and queue an approval-gated outreach action.",
    inputSchema: {
      type: "object",
      properties: {
        entityName: { type: "string" },
        overdueAmountQAR: { type: "number" },
        contractType: { type: "string", enum: ["Murabaha", "Ijarah", "Istisna'", "Halal B2B Trade"] },
        preferredLang: { type: "string", enum: ["ar", "en"] },
      },
      required: ["entityName", "overdueAmountQAR"],
    },
  },
  {
    name: "propose_restructure",
    description: "Generate a strictly non-compounding, zero-riba installment schedule under AAOIFI SS No. 8 §5/6.",
    inputSchema: {
      type: "object",
      properties: {
        overdueAmountQAR: { type: "number" },
        months: { type: "number", minimum: 1, maximum: 12 },
      },
      required: ["overdueAmountQAR", "months"],
    },
  },
  {
    name: "check_shariah_guardrails",
    description: "Compare conventional compounding late penalties vs. Qistos capped Ta'widh and charity-routed Gharamah.",
    inputSchema: {
      type: "object",
      properties: {
        amountQAR: { type: "number" },
        monthsDelayed: { type: "number" },
      },
      required: ["amountQAR", "monthsDelayed"],
    },
  },
];

export async function GET() {
  return NextResponse.json({
    server: "qistos-mcp",
    version: "0.1.0",
    protocol: "JSON-RPC 2.0",
    description: "MCP Server for Shariah-Compliant Receivables & Restructuring Automation",
    tools: MCP_TOOLS,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const id = body?.id ?? 1;
    const method = body?.method;
    const params = body?.params ?? {};

    if (method === "tools/list") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { tools: MCP_TOOLS },
      });
    }

    if (method === "tools/call") {
      const name = params?.name;
      const args = params?.arguments ?? {};

      if (name === "list_cases") {
        const { cases } = getWorkspaceState();
        const filtered = args.status ? cases.filter((c) => c.status === args.status) : cases;
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [
              {
                type: "text",
                text: JSON.stringify(
                  filtered.map((c) => ({
                    id: c.id,
                    entityName: c.entityName,
                    contractType: c.contractType,
                    overdueAmountQAR: c.overdueAmountQAR,
                    overdueDays: c.overdueDays,
                    status: c.status,
                    classification: c.classification,
                  })),
                  null,
                  2
                ),
              },
            ],
          },
        });
      }

      if (name === "create_claim") {
        const amount = Number(args.overdueAmountQAR ?? 0);
        if (!args.entityName || !Number.isFinite(amount) || amount <= 0) {
          return NextResponse.json({
            jsonrpc: "2.0",
            id,
            error: { code: -32602, message: "entityName and positive overdueAmountQAR are required." },
          });
        }
        const created = createClaim({
          entityName: String(args.entityName),
          overdueAmountQAR: Math.round(amount),
          contractType: args.contractType || "Murabaha",
          preferredLang: args.preferredLang === "ar" ? "ar" : "en",
        });
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(created, null, 2) }],
          },
        });
      }

      if (name === "propose_restructure") {
        const amount = Number(args.overdueAmountQAR ?? 42500);
        const months = Number(args.months ?? 3);
        const schedule = buildZeroRibaSchedule(amount, months);
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [
              {
                type: "text",
                text: JSON.stringify(
                  {
                    fiqhRef: "AAOIFI SS No. 8 §5/6",
                    compoundingFeeQAR: 0,
                    totalRepayableQAR: amount,
                    schedule,
                  },
                  null,
                  2
                ),
              },
            ],
          },
        });
      }

      if (name === "check_shariah_guardrails") {
        const comparison = compareRecoveryModels(
          Number(args.amountQAR ?? 42500),
          Number(args.monthsDelayed ?? 3)
        );
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(comparison, null, 2) }],
          },
        });
      }

      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        error: { code: -32601, message: `Unknown tool: ${name}` },
      });
    }

    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    });
  } catch {
    return NextResponse.json({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error" },
    });
  }
}
