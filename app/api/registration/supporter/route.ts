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
      const fcom = await prisma.kompetisiSup.findFirst({
        orderBy: { createdAt: "desc" },
      });
      if (fcom) {
        firstCom = fcom;
        const freg = await prisma.babakSup.findFirst({
          orderBy: { createdAt: "desc" },
          where: { idKompetisi: fcom?.id, isActivePoster: "on" },
        });
        firstReg = freg;
        if (freg) {
          const tms = await prisma.nilaiSup.findMany({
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
      const reg = await prisma.babakSup.findUnique({
        where: { id: search },
      });
      firstReg = reg;
      const fcom = await prisma.kompetisiSup.findUnique({
        where: { id: reg?.idKompetisi },
      });
      firstCom = fcom;
      const tms = await prisma.nilaiSup.findMany({
        orderBy: { createdAt: "desc" },
        where: { idBabak: reg?.id },
      });
      allTeams = tms;
    }
  }

  const allCom = await prisma.kompetisiSup.findMany({
    orderBy: { createdAt: "asc" },
  });
  const allReg = await prisma.babakSup.findMany({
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
