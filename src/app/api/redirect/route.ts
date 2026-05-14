import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const type = request.nextUrl.searchParams.get("type");
  if (type === "permanent") {
    return NextResponse.redirect(new URL("/", request.url), 301);
  }
  return NextResponse.redirect(new URL("/api-tester", request.url), 302);
}
