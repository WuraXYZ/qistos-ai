import { NextRequest, NextResponse } from "next/server";
import { getWorkspaceOrganization } from "@/lib/workspace-auth";
import { updateOrganizationWorkspace } from "@/lib/workspace-database";
import { decideAction } from "@/lib/store";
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

  if (body.decision !== "approved" && body.decision !== "rejected") {
    return NextResponse.json(
      { error: "decision must be 'approved' or 'rejected'." },
      { status: 400 }
    );
  }

  const { id } = await context.params;
  const approver =
    typeof body.approver === "string" && body.approver.trim()
      ? body.approver.trim()
      : "Workspace member";

  try {
    const saved = await updateOrganizationWorkspace(access.organizationId, (store) =>
      decideAction(id, body.decision as "approved" | "rejected", approver, store)
    );
    if (!saved.result) {
      return NextResponse.json({ error: `Action ${id} not found.` }, { status: 404 });
    }

    return NextResponse.json({ ...saved.result, state: saved.state });
  } catch (error) {
    console.error("Failed to decide organization action.", error);
    return NextResponse.json({ error: "Unable to save workspace decision." }, { status: 500 });
  }
}
