import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

interface Props {
  id: string;
  idNomorTanding: string;
  idGroup: string;
  idTeam: string;
  logo: string;
  tim: string;
  main: number;
  poin: number;
  gol: number;
  bobol: number;
  selisih: number;
  yellow: number;
  red: number;
  jmlKartu: number;
}

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idGroup = searchParams.get("idGroup");

  let group;
  const allTeams: Props[] = [];
  if (idGroup) {
    const grp = await prisma.groupStage.findUnique({
      where: { id: idGroup },
    });

    const teams = await prisma.klasemen.findMany({
      where: { idGroup },
    });
    if (teams.length > 0) {
      const prt = await prisma.pertandingan.findMany({
        where: { idBabak: grp?.idBabak },
      });
      const poins = await prisma.poin.findMany({
        where: { idBabak: grp?.idBabak },
      });
      const gols = await prisma.scorer.findMany({
        where: { idBabak: grp?.idBabak },
      });
      const bobols = await prisma.bobol.findMany({
        where: { idBabak: grp?.idBabak },
      });
      const yellows = await prisma.yellowCard.findMany({
        where: { idBabak: grp?.idBabak },
      });
      const reds = await prisma.redCard.findMany({
        where: { idBabak: grp?.idBabak },
      });
      teams.map((item) => {
        const myMain = prt.filter(
          (pt) =>
            (pt.idTeamA === item.idTeam || pt.idTeamB === item.idTeam) &&
            (pt.scoreA !== "-" || pt.scoreB !== "-"),
        );
        const myPoin = poins.filter((pn) => pn.idTeam === item.idTeam);
        const myGol = gols.filter((gl) => gl.idTeam === item.idTeam);
        const myBobol = bobols.filter((bl) => bl.idTeam === item.idTeam);
        const myYellow = yellows.filter((yl) => yl.idTeam === item.idTeam);
        const myRed = reds.filter((rd) => rd.idTeam === item.idTeam);
        const jmlYell = myYellow.length * 1;
        const jmlRed = myYellow.length * 2;

        const myResult = {
          id: item.id,
          idNomorTanding: item.idNomorTanding,
          idGroup: item.idGroup,
          idTeam: item.idTeam,
          logo: item.logo,
          tim: item.namaSekolah,
          main: myMain.length,
          poin: myPoin.length,
          gol: myGol.length,
          bobol: myBobol.length,
          selisih: myGol.length - myBobol.length,
          yellow: myYellow.length,
          red: myRed.length,
          jmlKartu: jmlYell + jmlRed,
        };
        allTeams.push(myResult);
      });
    }
  }

  return NextResponse.json({
    group,
    allTeams,
  });
}
