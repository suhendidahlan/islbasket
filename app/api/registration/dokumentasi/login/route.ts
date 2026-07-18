import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();

  let team;

  if (search) {
    const tms = await prisma.vendorDok.findUnique({
      where: { id: search },
    });
    team = tms;
  }

  return NextResponse.json({
    session,
    team,
  });
}
