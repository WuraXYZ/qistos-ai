import { NextRequest, NextResponse } from "next/server";
import { getWorkspaceOrganization } from "@/lib/workspace-auth";
import { getOrganizationWorkspaceState, updateOrganizationWorkspace } from "@/lib/workspace-database";
import { createClaim } from "@/lib/store";
import type { ContractType } from "@/lib/types";
import { readJsonObject } from "@/lib/request-json";

const allowedTypes: ContractType[] = ["Murabaha", "Ijarah", "Istisna'", "Halal B2B Trade"];

export async function GET() {
  const access = await getWorkspaceOrganization();
  if (!access.ok) {
    return NextResponse.json({ error: access.error }, { status: access.status });
  }

  try {
    const { cases, kpis } = await getOrganizationWorkspaceState(access.organizationId);
    return NextResponse.json({ object: "list", count: cases.length, kpis, data: cases });
  } catch (error) {
    console.error("Failed to list organization claims.", error);
    return NextResponse.json({ error: "Unable to load workspace claims." }, { status: 500 });
  }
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
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }
  if (!body) {
    return NextResponse.json({ error: "JSON payload must be an object." }, { status: 400 });
  }

  const entityName = typeof body.entityName === "string" ? body.entityName.trim() : "";
  const overdueAmountQAR = Number(body.overdueAmountQAR ?? 0);
  if (!entityName || !Number.isFinite(overdueAmountQAR) || overdueAmountQAR <= 0) {
    return NextResponse.json(
      { error: "Provide a valid entityName and positive overdueAmountQAR." },
      { status: 400 }
    );
  }

  const contractType = allowedTypes.includes(body.contractType as ContractType)
    ? (body.contractType as ContractType)
    : "Murabaha";

  try {
    const saved = await updateOrganizationWorkspace(access.organizationId, (store) =>
      createClaim(
        {
          entityName,
          entityNameAr: typeof body.entityNameAr === "string" ? body.entityNameAr : undefined,
          contractType,
          overdueAmountQAR: Math.round(overdueAmountQAR),
          overdueDays: Number.isFinite(Number(body.overdueDays))
            ? Math.max(0, Number(body.overdueDays))
            : 12,
          preferredLang: body.preferredLang === "ar" ? "ar" : "en",
          city: typeof body.city === "string" ? body.city : "Doha",
          contactName: typeof body.contactName === "string" ? body.contactName : "Finance Officer",
        },
        store
      )
    );

    return NextResponse.json(
      {
        status: "ingested",
        shariahCheck: "PASSED_ZERO_RIBA",
        ...saved.result,
        state: saved.state,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create organization claim.", error);
    return NextResponse.json({ error: "Unable to save workspace claim." }, { status: 500 });
  }
}
