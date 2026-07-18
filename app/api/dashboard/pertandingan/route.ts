import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id");
  const session = await auth();

  let match;
  let allMatches;
  let lineUpA;
  let lineUpB;
  let scoreA;
  let scoreB;
  let yellowA;
  let yellowB;
  let redA;
  let redB;
  let foulA;
  let foulB;
  let golTimA;
  let golTimB;
  let bobolTimA;
  let bobolTimB;
  let foulTimA;
  let foulTimB;
  let yellowTimA;
  let yellowTimB;
  let redTimA;
  let redTimB;
  let allReferee;
  let matchRef;
  let poin;

  if (id) {
    const prt = await prisma.pertandingan.findUnique({
      where: { id },
    });
    match = prt;
    allMatches = await prisma.pertandingan.findMany({
      where: { idRegional: prt?.idRegional },
    });

    const line = await prisma.pemain.findMany({
      where: { statusVerif: "lolos" },
    });
    const lineA = line.filter((dt) => dt.idTeam === prt?.idTeamA);
    lineUpA = lineA;
    const lineB = line.filter((dt) => dt.idTeam === prt?.idTeamB);
    lineUpB = lineB;

    //score
    const scr = await prisma.scorer.findMany();
    const scrA = scr.filter(
      (sc) => sc.idPertandingan === id && sc.idTeam === prt?.idTeamA,
    );
    scoreA = scrA;
    const scrB = scr.filter(
      (sc) => sc.idPertandingan === id && sc.idTeam === prt?.idTeamB,
    );
    scoreB = scrB;

    //yellow
    const yellow = await prisma.yellowCard.findMany();
    const yelA = yellow.filter(
      (yc) => yc.idPertandingan === id && yc.idTeam === prt?.idTeamA,
    );
    yellowA = yelA;
    const yelB = yellow.filter(
      (yc) => yc.idPertandingan === id && yc.idTeam === prt?.idTeamB,
    );
    yellowB = yelB;

    //red
    const red = await prisma.redCard.findMany();
    const rdA = red.filter(
      (rd) => rd.idPertandingan === id && rd.idTeam === prt?.idTeamA,
    );
    redA = rdA;
    const rdB = red.filter(
      (rd) => rd.idPertandingan === id && rd.idTeam === prt?.idTeamB,
    );
    redB = rdB;

    //foul
    const fouls = await prisma.fouls.findMany();
    const flA = fouls.filter(
      (fl) => fl.idPertandingan === id && fl.idTeam === prt?.idTeamA,
    );
    foulA = flA;
    const flB = fouls.filter(
      (fl) => fl.idPertandingan === id && fl.idTeam === prt?.idTeamB,
    );
    foulB = flB;

    //tim Statistik
    const golA = scr.filter((sc) => sc.idTeam === prt?.idTeamA);
    golTimA = golA;
    const golB = scr.filter((sc) => sc.idTeam === prt?.idTeamB);
    golTimB = golB;

    const bobols = await prisma.bobol.findMany();
    const bblA = bobols.filter((bb) => bb.idTeam === prt?.idTeamA);
    bobolTimA = bblA;
    const bblB = bobols.filter((bb) => bb.idTeam === prt?.idTeamB);
    bobolTimB = bblB;

    const folA = fouls.filter((fl) => fl.idTeam === prt?.idTeamA);
    foulTimA = folA;
    const folB = fouls.filter((fl) => fl.idTeam === prt?.idTeamB);
    foulTimB = folB;

    const ylA = yellow.filter((yc) => yc.idTeam === prt?.idTeamA);
    yellowTimA = ylA;
    const ylB = yellow.filter((yc) => yc.idTeam === prt?.idTeamB);
    yellowTimB = ylB;

    const rddA = red.filter((rd) => rd.idTeam === prt?.idTeamA);
    redTimA = rddA;
    const rddB = red.filter((rd) => rd.idTeam === prt?.idTeamB);
    redTimB = rddB;

    allReferee = await prisma.referee.findMany({
      where: { idRegional: prt?.idRegional, statusVerif: "lolos" },
    });
    matchRef = await prisma.matchRef.findMany({
      where: { idPertandingan: prt?.id },
    });
    poin = await prisma.poin.findMany({
      where: { idPertandingan: id },
    });
  }

  return NextResponse.json({
    session,
    match,
    allMatches,
    lineUpA,
    lineUpB,
    scoreA,
    scoreB,
    yellowA,
    yellowB,
    redA,
    redB,
    foulA,
    foulB,
    golTimA,
    golTimB,
    bobolTimA,
    bobolTimB,
    foulTimA,
    foulTimB,
    yellowTimA,
    yellowTimB,
    redTimA,
    redTimB,
    allReferee,
    matchRef,
    poin,
  });
}
