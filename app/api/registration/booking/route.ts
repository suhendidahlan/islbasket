import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();

  let team;
  let regis;
  if (search) {
    team = await prisma.team.findUnique({
      where: { id: search },
    });
    regis = await prisma.bookingRegis.findMany({
      where: { idTeamUndangan: search },
    });
  }
  return NextResponse.json({ session, team, regis });
}
