import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");

  let noTan;
  let team;
  let regis;
  let regisNon;
  if (search) {
    noTan = await prisma.nomorTanding.findMany({
      where: { idRegional: search },
    });
    team = await prisma.team.findMany({
      where: { idRegional: search },
    });
    const reg = await prisma.bookingRegis.findMany({
      where: { idRegional: search },
    });
    regis = reg.filter((dt) => dt.statusUndangan === "undangan");
    regisNon = reg.filter((dt) => dt.statusUndangan === "non");
  }
  return NextResponse.json({ noTan, team, regis, regisNon });
}
