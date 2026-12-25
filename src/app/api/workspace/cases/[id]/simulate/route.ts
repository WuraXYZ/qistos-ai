import { NextRequest, NextResponse } from "next/server";
import { getWorkspaceOrganization } from "@/lib/workspace-auth";
import { updateOrganizationWorkspace } from "@/lib/workspace-database";
import { simulateDebtorReply } from "@/lib/store";
import { readJsonObject } from "@/lib/request-json";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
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

  const text = typeof body.text === "string" ? body.text.trim() : "";
  if (!text) {
    return NextResponse.json({ error: "Reply text is required." }, { status: 400 });
  }

  const { id } = await context.params;
  try {
    const saved = await updateOrganizationWorkspace(access.organizationId, (store) =>
      simulateDebtorReply(id, text, body.lang === "ar" ? "ar" : "en", store)
    );
    if (!saved.result) {
      return NextResponse.json({ error: `Case ${id} not found.` }, { status: 404 });
    }

    return NextResponse.json({ ...saved.result, state: saved.state });
  } catch (error) {
    console.error("Failed to simulate organization debtor reply.", error);
    return NextResponse.json({ error: "Unable to save workspace reply." }, { status: 500 });
  }
}
