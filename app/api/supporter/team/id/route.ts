import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();

  let team;
  let pemain;
  let pVote;
  let kVote;

  if (search) {
    team = await prisma.nilaiSup.findUnique({
      where: { id: search },
    });
    pemain = await prisma.pemainSup.findMany({
      where: { idTeam: search, statusVerif: "lolos" },
    });
    const pV = await prisma.pVote.findMany({
      where: { idTeam: search },
    });
    pVote = pV.length;
    const kVoters = await prisma.kVote.findMany({});
    const kV = kVoters.filter(
      (dt) =>
        dt.idTeamA === search || dt.idTeamB === search || dt.idTeamC === search,
    );
    kVote = kV.length;
  }

  return NextResponse.json({
    session,
    team,
    pemain,
    pVote,
    kVote,
  });
}
