import { NextRequest, NextResponse } from "next/server";
import { simulateDebtorReply } from "@/lib/store";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const text = String(body?.text ?? "").trim();
    const lang = body?.lang === "ar" ? "ar" : "en";

    if (!text) {
      return NextResponse.json({ error: "Reply text is required." }, { status: 400 });
    }

    const result = simulateDebtorReply(id, text, lang);
    if (!result) {
      return NextResponse.json({ error: `Case ${id} not found.` }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }
}
