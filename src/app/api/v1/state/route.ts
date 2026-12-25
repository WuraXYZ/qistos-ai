import { NextResponse } from "next/server";
import { getWorkspaceState } from "@/lib/store";

export async function GET() {
  return NextResponse.json(getWorkspaceState());
}
