import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");

  const match = await prisma.pertandingan.findFirst({
    where: { scoreA: { not: "-" }, scoreB: { not: "-" } },
    orderBy: { id: "desc" },
  });

  const fouls = await prisma.fouls.findMany();

  const yellow = await prisma.yellowCard.findMany();

  const red = await prisma.redCard.findMany();

  let foulA;
  let foulB;
  let ycA;
  let ycB;
  let rcA;
  let rcB;

  if (match) {
    foulA = fouls.filter((dt) => dt.idTeam === match.idTeamA);
    foulB = fouls.filter((dt) => dt.idTeam === match.idTeamB);
    ycA = yellow.filter((dt) => dt.idTeam === match.idTeamA);
    ycB = yellow.filter((dt) => dt.idTeam === match.idTeamB);
    rcA = red.filter((dt) => dt.idTeam === match.idTeamA);
    rcB = red.filter((dt) => dt.idTeam === match.idTeamB);
  } else {
    foulA = {};
    foulB = {};
    ycA = {};
    ycB = {};
    rcA = {};
    rcB = {};
  }

  return NextResponse.json({ match, foulA, foulB, ycA, ycB, rcA, rcB });
}
