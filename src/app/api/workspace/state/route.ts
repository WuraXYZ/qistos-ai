import { NextResponse } from "next/server";
import { getWorkspaceOrganization } from "@/lib/workspace-auth";
import { getOrganizationWorkspaceState } from "@/lib/workspace-database";

export async function GET() {
  const access = await getWorkspaceOrganization();
  if (!access.ok) {
    return NextResponse.json({ error: access.error }, { status: access.status });
  }

  try {
    return NextResponse.json(await getOrganizationWorkspaceState(access.organizationId));
  } catch (error) {
    console.error("Failed to load organization workspace state.", error);
    return NextResponse.json({ error: "Unable to load workspace data." }, { status: 500 });
  }
}
