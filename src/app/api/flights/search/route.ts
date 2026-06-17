import { NextRequest, NextResponse } from "next/server";
import { generateMockFlights } from "@/lib/mockData";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";
  const date = searchParams.get("date") || "";

  if (!from || !to) {
    return NextResponse.json({ error: "from and to are required" }, { status: 400 });
  }

  // In production, integrate with actual flight APIs (Amadeus, Skyscanner, etc.)
  const flights = generateMockFlights(from, to, date);

  return NextResponse.json({
    flights,
    meta: { total: flights.length, from, to, date },
  });
}
