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
  let allTeams;
  if (search) {
    if (search === "first") {
      const fcom = await prisma.kompetisi.findFirst({
        orderBy: { createdAt: "desc" },
        where: { isActivePoster: "on" },
      });
      if (fcom) {
        firstCom = fcom;
        const freg = await prisma.kategoriRegional.findFirst({
          orderBy: { createdAt: "desc" },
          where: { idKompetisi: fcom?.id, isActive: true },
        });
        firstReg = freg;
        if (freg) {
          const mday = await prisma.nomorTanding.findMany({
            orderBy: { createdAt: "asc" },
            where: { idRegional: freg?.id },
          });
          noTan = mday;
          const tms = await prisma.team.findMany({
            orderBy: { createdAt: "asc" },
            where: { idRegional: freg?.id },
          });
          allTeams = tms;
        } else {
          noTan = [];
          allTeams = [];
        }
      } else {
        firstReg = [];
        noTan = [];
        allTeams = [];
      }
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
      const tms = await prisma.team.findMany({
        orderBy: { createdAt: "asc" },
        where: { idRegional: reg?.id },
      });
      allTeams = tms;
    }
  }

  const allCom = await prisma.kompetisi.findMany({
    orderBy: { createdAt: "asc" },
    where: { isActivePoster: "on" },
  });
  const allReg = await prisma.kategoriRegional.findMany({
    orderBy: { createdAt: "desc" },
    where: { isActive: true },
  });

  return NextResponse.json({
    session,
    allCom,
    firstCom,
    allReg,
    firstReg,
    allTeams,
    noTan,
  });
}
