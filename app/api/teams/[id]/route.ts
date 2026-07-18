import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();
  let myTeam;
  let pemain;
  let scorer;
  let foul;
  let yellow;
  let red;
  let voteIsActive;
  let idPemainVote;
  if (search) {
    const tm = await prisma.team.findUnique({
      where: { id: search },
    });
    myTeam = tm;
    const player = await prisma.pemain.findMany({
      where: { idTeam: search, statusVerif: "lolos" },
      orderBy: { id: "asc" },
    });
    pemain = player;
    const scr = await prisma.scorer.findMany({
      where: { idTeam: search },
    });
    scorer = scr;
    const fls = await prisma.fouls.findMany({
      where: { idTeam: search },
    });
    foul = fls;
    const yell = await prisma.yellowCard.findMany({
      where: { idTeam: search },
    });
    yellow = yell;
    const rd = await prisma.redCard.findMany({
      where: { idTeam: search },
    });
    red = rd;
    if (tm) {
      const reg = await prisma.kategoriRegional.findUnique({
        where: { id: tm.idRegional },
      });
      if (reg?.isVote == true) {
        voteIsActive = true;
      } else {
        voteIsActive = false;
      }
    }
  }
  if (session) {
    const voter = await prisma.pemainVote.findUnique({
      where: { idUser: session.user.id },
    });
    if (voter) {
      idPemainVote = voter.idPemain;
    } else {
      idPemainVote = "";
    }
  }
  const allVotes = await prisma.pemainVote.findMany();

  return NextResponse.json({
    myTeam,
    session,
    pemain,
    scorer,
    foul,
    yellow,
    red,
    voteIsActive,
    idPemainVote,
    allVotes,
  });
}
