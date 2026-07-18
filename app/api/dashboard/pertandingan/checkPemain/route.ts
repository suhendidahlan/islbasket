import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id");
  const session = await auth();

  let match;
  let jabatanA;
  let jabatanB;
  let lineUpA;
  let lineUpB;
  let yellowTimA;
  let yellowTimB;
  let redTimA;
  let redTimB;
  let scorerA;
  let scorerB;
  let foulA;
  let foulB;

  if (id) {
    const prt = await prisma.pertandingan.findUnique({
      where: { id },
    });
    match = prt;

    const line = await prisma.pemain.findMany({
      where: { statusVerif: "lolos" },
    });
    jabatanA = line.filter((obj, i, arr) => {
      return (
        arr.findIndex(
          (dt) => dt.idTeam === prt?.idTeamA && dt.jabatan === obj.jabatan,
        ) === i
      );
    });
    jabatanB = line.filter((obj, i, arr) => {
      return (
        arr.findIndex(
          (dt) => dt.idTeam === prt?.idTeamB && dt.jabatan === obj.jabatan,
        ) === i
      );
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
    scorerA = scrA;
    const scrB = scr.filter(
      (sc) => sc.idPertandingan === id && sc.idTeam === prt?.idTeamB,
    );
    scorerB = scrB;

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

    //yellow
    const yellow = await prisma.yellowCard.findMany();
    //red
    const red = await prisma.redCard.findMany();

    //tim Statistik

    const ylA = yellow.filter((yc) => yc.idTeam === prt?.idTeamA);
    yellowTimA = ylA;
    const ylB = yellow.filter((yc) => yc.idTeam === prt?.idTeamB);
    yellowTimB = ylB;

    const rddA = red.filter((rd) => rd.idTeam === prt?.idTeamA);
    redTimA = rddA;
    const rddB = red.filter((rd) => rd.idTeam === prt?.idTeamB);
    redTimB = rddB;
  }

  return NextResponse.json({
    session,
    match,
    jabatanA,
    jabatanB,
    lineUpA,
    lineUpB,
    yellowTimA,
    yellowTimB,
    redTimA,
    redTimB,
    scorerA,
    scorerB,
    foulA,
    foulB,
  });
}
