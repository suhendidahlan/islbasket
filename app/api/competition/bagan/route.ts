import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();

  let firstCom;
  let firstReg;
  let noTan;
  let babak;
  let allKnock;
  let allTeams;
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
      babak = await prisma.babak.findMany({
        orderBy: { createdAt: "desc" },
        where: { idRegional: firstReg?.id, jenis: "knock" },
      });
      const grp = await prisma.knockOut.findMany({
        orderBy: { createdAt: "asc" },
        where: { idRegional: firstReg?.id },
      });
      allKnock = grp;
      const tms = await prisma.gugurTeam.findMany({
        orderBy: { createdAt: "desc" },
        where: { idRegional: firstReg?.id },
      });
      allTeams = tms;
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
      babak = await prisma.babak.findMany({
        orderBy: { createdAt: "desc" },
        where: { idRegional: reg?.id, jenis: "knock" },
      });
      const grp = await prisma.knockOut.findMany({
        orderBy: { createdAt: "asc" },
        where: { idRegional: reg?.id },
      });
      allKnock = grp;
      const tms = await prisma.gugurTeam.findMany({
        orderBy: { createdAt: "desc" },
        where: { idRegional: reg?.id },
      });
      allTeams = tms;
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
    allKnock,
    allTeams,
    noTan,
    babak,
  });
}
