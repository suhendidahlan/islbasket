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
      const fcom = await prisma.kompetisi.findFirst({
        orderBy: { createdAt: "desc" },
      });
      if (fcom) {
        firstCom = fcom;
        const freg = await prisma.kategoriRegional.findFirst({
          orderBy: { createdAt: "desc" },
          where: { idKompetisi: fcom?.id },
        });
        firstReg = freg;
        if (freg) {
          const tms = await prisma.vendorDok.findMany({
            orderBy: { createdAt: "desc" },
            where: { idRegional: freg?.id },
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
      const reg = await prisma.kategoriRegional.findUnique({
        where: { id: search },
      });
      firstReg = reg;
      const fcom = await prisma.kompetisi.findUnique({
        where: { id: reg?.idKompetisi },
      });
      firstCom = fcom;
      const tms = await prisma.vendorDok.findMany({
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
    allTeams,
  });
}
