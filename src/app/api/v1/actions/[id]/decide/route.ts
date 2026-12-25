import { NextRequest, NextResponse } from "next/server";
import { decideAction } from "@/lib/store";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const decision = body?.decision;

    if (decision !== "approved" && decision !== "rejected") {
      return NextResponse.json(
        { error: "decision must be 'approved' or 'rejected'." },
        { status: 400 }
      );
    }

    const approver = typeof body?.approver === "string" && body.approver.trim()
      ? body.approver.trim()
      : "Hussein Alamutu (Ops Lead)";

    const result = decideAction(id, decision, approver);
    if (!result) {
      return NextResponse.json({ error: `Action ${id} not found.` }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }
}
