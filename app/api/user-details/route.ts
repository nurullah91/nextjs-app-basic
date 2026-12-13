import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    role: "admin",
    framework: "Next.js 16",
  });
}
