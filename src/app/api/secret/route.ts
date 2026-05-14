import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    { error: "Authorization required", hint: "You need the Matrix of Leadership" },
    { status: 401 }
  );
}
