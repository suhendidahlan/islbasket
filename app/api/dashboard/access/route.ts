import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";

export async function GET() {
  const session = await auth();
  let akses;

  if (session?.user.role === "admin") {
    akses = true;
  } else {
    akses = false;
  }

  return NextResponse.json({
    akses,
  });
}
