import { NextRequest, NextResponse } from "next/server";
import { generateMockHotels } from "@/lib/mockData";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const city = searchParams.get("city") || "";
  const checkin = searchParams.get("checkin") || "";
  const checkout = searchParams.get("checkout") || "";

  if (!city) return NextResponse.json({ error: "city is required" }, { status: 400 });

  const hotels = generateMockHotels(city);
  return NextResponse.json({ hotels, meta: { total: hotels.length, city, checkin, checkout } });
}
