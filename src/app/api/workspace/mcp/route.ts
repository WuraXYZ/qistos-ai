import { NextRequest, NextResponse } from "next/server";
import { getWorkspaceOrganization } from "@/lib/workspace-auth";
import { getOrganizationWorkspaceState, updateOrganizationWorkspace } from "@/lib/workspace-database";
import { createClaim } from "@/lib/store";
import { buildZeroRibaSchedule, compareRecoveryModels } from "@/lib/shariah";
import type { ContractType } from "@/lib/types";
import { readJsonObject } from "@/lib/request-json";

const contracts: ContractType[] = ["Murabaha", "Ijarah", "Istisna'", "Halal B2B Trade"];
const tools = [
  {
    name: "list_cases",
    description: "List cases from the active organization's workspace.",
    inputSchema: { type: "object", properties: { status: { type: "string" } } },
  },
  {
    name: "create_claim",
    description: "Add a claim to the active organization's workspace.",
    inputSchema: {
      type: "object",
      properties: {
        entityName: { type: "string" },
        overdueAmountQAR: { type: "number" },
        contractType: { type: "string", enum: contracts },
        preferredLang: { type: "string", enum: ["ar", "en"] },
      },
      required: ["entityName", "overdueAmountQAR"],
    },
  },
  {
    name: "propose_restructure",
    description: "Generate a zero-riba installment schedule.",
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
    description: "Compare recovery models against Qistos Shariah guardrails.",
    inputSchema: {
      type: "object",
      properties: { amountQAR: { type: "number" }, monthsDelayed: { type: "number" } },
      required: ["amountQAR", "monthsDelayed"],
    },
  },
];

export async function GET() {
  const access = await getWorkspaceOrganization();
  if (!access.ok) {
    return NextResponse.json({ error: access.error }, { status: access.status });
  }

  return NextResponse.json({ server: "qistos-workspace-mcp", version: "0.1.0", tools });
}

export async function POST(request: NextRequest) {
  const access = await getWorkspaceOrganization();
  if (!access.ok) {
    return NextResponse.json({ error: access.error }, { status: access.status });
  }

  let body: Record<string, unknown> | null;
  try {
    body = await readJsonObject(request);
  } catch {
    return NextResponse.json({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error" },
    });
  }
  if (!body) {
    return NextResponse.json({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32600, message: "Request payload must be an object." },
    });
  }

  const id = body.id ?? 1;
  const params =
    typeof body.params === "object" && body.params !== null && !Array.isArray(body.params)
      ? (body.params as Record<string, unknown>)
      : {};

  if (body.method === "tools/list") {
    return NextResponse.json({ jsonrpc: "2.0", id, result: { tools } });
  }
  if (body.method !== "tools/call") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${String(body.method)}` },
    });
  }

  const args =
    typeof params.arguments === "object" &&
    params.arguments !== null &&
    !Array.isArray(params.arguments)
      ? (params.arguments as Record<string, unknown>)
      : {};

  try {
    if (params.name === "list_cases") {
      const { cases } = await getOrganizationWorkspaceState(access.organizationId);
      const filtered = args.status ? cases.filter((item) => item.status === args.status) : cases;
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(filtered, null, 2) }],
        },
      });
    }

    if (params.name === "create_claim") {
      const entityName = typeof args.entityName === "string" ? args.entityName.trim() : "";
      const amount = Number(args.overdueAmountQAR ?? 0);
      if (!entityName || !Number.isFinite(amount) || amount <= 0) {
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          error: { code: -32602, message: "entityName and positive overdueAmountQAR are required." },
        });
      }

      const contractType = contracts.includes(args.contractType as ContractType)
        ? (args.contractType as ContractType)
        : "Murabaha";
      const saved = await updateOrganizationWorkspace(access.organizationId, (store) =>
        createClaim(
          {
            entityName,
            overdueAmountQAR: Math.round(amount),
            contractType,
            preferredLang: args.preferredLang === "ar" ? "ar" : "en",
          },
          store
        )
      );

      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(saved.result, null, 2) }],
        },
        state: saved.state,
      });
    }

    if (params.name === "propose_restructure") {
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
              text: JSON.stringify({
                fiqhRef: "AAOIFI SS No. 8 §5/6",
                compoundingFeeQAR: 0,
                totalRepayableQAR: amount,
                schedule,
              }),
            },
          ],
        },
      });
    }

    if (params.name === "check_shariah_guardrails") {
      const result = compareRecoveryModels(
        Number(args.amountQAR ?? 42500),
        Number(args.monthsDelayed ?? 3)
      );
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] },
      });
    }

    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Unknown tool: ${String(params.name)}` },
    });
  } catch (error) {
    console.error("Failed to execute organization MCP request.", error);
    return NextResponse.json(
      { jsonrpc: "2.0", id, error: { code: -32603, message: "Workspace operation failed." } },
      { status: 500 }
    );
  }
}
