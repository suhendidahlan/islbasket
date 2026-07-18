import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();

  interface Props {
    id: string;
    idNomorTanding: string;
    idBabak: string;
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

  let firstCom;
  let firstReg;
  let noTan;
  let babak;
  let allGroups;
  let allTeamsKlas;
  let allPrt;
  let allPoins;
  let allGols;
  let allBobols;
  let allYellows;
  let allReds;
  // const allTeams: Props[] = [];
  if (search) {
    if (search === "first") {
      const fcom = await prisma.kompetisi.findFirst({
        orderBy: { createdAt: "desc" },
      });
      firstCom = fcom;
      const freg = await prisma.kategoriRegional.findFirst({
        orderBy: { createdAt: "desc" },
        where: { idKompetisi: firstCom?.id },
      });
      firstReg = freg;
      const mday = await prisma.nomorTanding.findMany({
        orderBy: { createdAt: "asc" },
        where: { idRegional: firstReg?.id },
      });
      noTan = mday;
      const bbk = await prisma.babak.findMany({
        where: { idRegional: firstReg?.id, jenis: "group" },
        orderBy: { createdAt: "desc" },
      });
      babak = bbk;
      const grp = await prisma.groupStage.findMany({
        orderBy: { createdAt: "asc" },
        where: { idRegional: firstReg?.id },
      });
      allGroups = grp;
      const tms = await prisma.klasemen.findMany({
        orderBy: { createdAt: "desc" },
        where: { idRegional: firstReg?.id },
      });
      allTeamsKlas = tms;

      allPrt = await prisma.pertandingan.findMany({
        where: { idRegional: firstReg?.id },
      });
      allPoins = await prisma.poin.findMany({
        where: { idRegional: firstReg?.id },
      });
      allGols = await prisma.scorer.findMany({
        where: { idRegional: firstReg?.id },
      });
      allBobols = await prisma.bobol.findMany({
        where: { idRegional: firstReg?.id },
      });
      allYellows = await prisma.yellowCard.findMany({
        where: { idRegional: firstReg?.id },
      });
      allReds = await prisma.redCard.findMany({
        where: { idRegional: firstReg?.id },
      });
    } else {
      const reg = await prisma.kategoriRegional.findUnique({
        where: { id: search },
      });
      firstReg = reg;
      const fcom = await prisma.kompetisi.findUnique({
        where: { id: reg?.idKompetisi },
      });
      firstCom = fcom;
      const mday = await prisma.nomorTanding.findMany({
        orderBy: { createdAt: "asc" },
        where: { idRegional: reg?.id },
      });
      noTan = mday;
      const bbk = await prisma.babak.findMany({
        where: { idRegional: reg?.id, jenis: "group" },
        orderBy: { createdAt: "desc" },
      });
      babak = bbk;
      const grp = await prisma.groupStage.findMany({
        orderBy: { createdAt: "asc" },
        where: { idRegional: reg?.id },
      });
      allGroups = grp;
      const tms = await prisma.klasemen.findMany({
        orderBy: { createdAt: "desc" },
        where: { idRegional: reg?.id },
      });
      allTeamsKlas = tms;

      allPrt = await prisma.pertandingan.findMany({
        where: { idRegional: reg?.id },
      });
      allPoins = await prisma.poin.findMany({
        where: { idRegional: reg?.id },
      });
      allGols = await prisma.scorer.findMany({
        where: { idRegional: reg?.id },
      });
      allBobols = await prisma.bobol.findMany({
        where: { idRegional: reg?.id },
      });
      allYellows = await prisma.yellowCard.findMany({
        where: { idRegional: reg?.id },
      });
      allReds = await prisma.redCard.findMany({
        where: { idRegional: reg?.id },
      });
    }
  }

  const allCom = await prisma.kompetisi.findMany({
    orderBy: { createdAt: "asc" },
  });
  const allReg = await prisma.kategoriRegional.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    session,
    allCom,
    firstCom,
    allReg,
    firstReg,
    allGroups,
    allTeamsKlas,
    noTan,
    babak,
    allPrt,
    allPoins,
    allGols,
    allBobols,
    allYellows,
    allReds,
  });
}
