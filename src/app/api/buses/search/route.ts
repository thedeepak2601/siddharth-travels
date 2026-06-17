import { NextRequest, NextResponse } from "next/server";
import { generateMockBuses } from "@/lib/mockData";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";

  if (!from || !to) return NextResponse.json({ error: "from and to are required" }, { status: 400 });

  const buses = generateMockBuses(from, to);
  return NextResponse.json({ buses, meta: { total: buses.length, from, to } });
}
