import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { getWorkspaceAdministrator } from "@/lib/workspace-auth";
import { readJsonObject } from "@/lib/request-json";

export async function POST(request: NextRequest) {
  const access = await getWorkspaceAdministrator();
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

  const emailAddress =
    typeof body.emailAddress === "string" ? body.emailAddress.trim().toLowerCase() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const clerk = await clerkClient();
    const invitation = await clerk.organizations.createOrganizationInvitation({
      organizationId: access.organizationId,
      inviterUserId: userId,
      emailAddress,
      role: "org:member",
      redirectUrl: new URL("/sign-up", process.env.APP_URL ?? request.nextUrl.origin).toString(),
    });

    return NextResponse.json(
      { status: "invited", emailAddress: invitation.emailAddress },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create organization invitation.", error);
    return NextResponse.json({ error: "Unable to send this invitation." }, { status: 500 });
  }
}
