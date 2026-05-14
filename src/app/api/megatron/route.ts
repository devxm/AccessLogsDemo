import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    { error: "Megatron has malfunctioned again", code: "DECEPTICON_FAILURE" },
    { status: 500 }
  );
}

export async function POST() {
  return NextResponse.json(
    { error: "Megatron's plan has backfired", code: "DECEPTICON_FAILURE" },
    { status: 500 }
  );
}
