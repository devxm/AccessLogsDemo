import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const fighter = request.nextUrl.searchParams.get("fighter") ?? "optimus";
  return NextResponse.json({
    winner: "optimus",
    loser: "megatron",
    queriedFighter: fighter,
    quote: "One shall stand, one shall fall.",
  });
}

export async function POST(request: NextRequest) {
  let body: unknown = null;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  return NextResponse.json({
    accepted: true,
    matchup: body,
    outcome: "Autobots victorious",
  });
}
