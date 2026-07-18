import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();

  let firstCom;
  let firstReg;
  let allTeams;
  if (search) {
    if (search === "first") {
      const fcom = await prisma.kompetisiDance.findFirst({
        orderBy: { createdAt: "desc" },
      });
      if (fcom) {
        firstCom = fcom;
        const freg = await prisma.babakDance.findFirst({
          orderBy: { createdAt: "desc" },
          where: { idKompetisi: fcom?.id },
        });
        firstReg = freg;
        if (freg) {
          const tms = await prisma.teamDance.findMany({
            orderBy: { createdAt: "desc" },
            where: { idBabak: freg?.id },
          });
          allTeams = tms;
        } else {
          allTeams = [];
        }
      } else {
        firstReg = [];
        allTeams = [];
      }
    } else {
      const reg = await prisma.babakDance.findUnique({
        where: { id: search },
      });
      firstReg = reg;
      const fcom = await prisma.kompetisiDance.findUnique({
        where: { id: reg?.idKompetisi },
      });
      firstCom = fcom;
      const tms = await prisma.teamDance.findMany({
        orderBy: { createdAt: "desc" },
        where: { idBabak: reg?.id },
      });
      allTeams = tms;
    }
  }

  const allCom = await prisma.kompetisiDance.findMany({
    orderBy: { createdAt: "asc" },
  });
  const allReg = await prisma.babakDance.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    session,
    allCom,
    firstCom,
    allReg,
    firstReg,
    allTeams,
  });
}
