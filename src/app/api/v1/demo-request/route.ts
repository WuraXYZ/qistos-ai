import { NextRequest, NextResponse } from "next/server";

interface DemoRequest {
  id: string;
  name: string;
  email: string;
  company: string;
  portfolioType: string;
  notes?: string;
  createdAt: string;
}

const g = globalThis as unknown as { __qistosDemoRequests?: DemoRequest[] };

export async function GET() {
  return NextResponse.json({
    count: g.__qistosDemoRequests?.length ?? 0,
    data: g.__qistosDemoRequests ?? [],
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const company = String(body?.company ?? "").trim();
    const portfolioType = String(body?.portfolioType ?? "Murabaha SME Lending").trim();
    const notes = body?.notes ? String(body.notes).trim() : "";

    if (!name || !email || !email.includes("@") || !company) {
      return NextResponse.json(
        { error: "Please provide your name, work email, and company name." },
        { status: 400 }
      );
    }

    if (!g.__qistosDemoRequests) {
      g.__qistosDemoRequests = [];
    }

    const entry: DemoRequest = {
      id: `DEMO-${100 + g.__qistosDemoRequests.length + 1}`,
      name,
      email,
      company,
      portfolioType,
      notes,
      createdAt: new Date().toISOString(),
    };
    g.__qistosDemoRequests.unshift(entry);

    return NextResponse.json(
      {
        status: "received",
        message: "Thank you — our Doha team will follow up within 24 hours with a tailored walkthrough.",
        request: entry,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }
}
