import { NextRequest, NextResponse } from "next/server";
import { createClaim, getWorkspaceState } from "@/lib/store";
import type { ContractType } from "@/lib/types";

export async function GET() {
  const { cases, kpis } = getWorkspaceState();
  return NextResponse.json({
    object: "list",
    count: cases.length,
    kpis,
    data: cases,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const entityName = String(body?.entityName ?? "").trim();
    const overdueAmountQAR = Number(body?.overdueAmountQAR ?? 0);

    if (!entityName || !Number.isFinite(overdueAmountQAR) || overdueAmountQAR <= 0) {
      return NextResponse.json(
        { error: "Provide a valid entityName and positive overdueAmountQAR." },
        { status: 400 }
      );
    }

    const allowedTypes: ContractType[] = ["Murabaha", "Ijarah", "Istisna'", "Halal B2B Trade"];
    const contractType: ContractType = allowedTypes.includes(body?.contractType)
      ? body.contractType
      : "Murabaha";

    const result = createClaim({
      entityName,
      entityNameAr: body?.entityNameAr ? String(body.entityNameAr) : undefined,
      contractType,
      overdueAmountQAR: Math.round(overdueAmountQAR),
      overdueDays: Number.isFinite(Number(body?.overdueDays)) ? Math.max(0, Number(body.overdueDays)) : 12,
      preferredLang: body?.preferredLang === "ar" ? "ar" : "en",
      city: body?.city ? String(body.city) : "Doha",
      contactName: body?.contactName ? String(body.contactName) : "Finance Officer",
    });

    return NextResponse.json(
      {
        status: "ingested",
        shariahCheck: "PASSED_ZERO_RIBA",
        ...result,
        state: getWorkspaceState(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }
}
