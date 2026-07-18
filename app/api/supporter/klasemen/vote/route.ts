import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

interface Props {
  id: number;
  idTeam: string;
  logo: string;
  namaTim: string;
  jmlVote: number;
}

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();

  let firstCom;
  let firstReg;
  let allTeams;
  let kVotes;
  if (search) {
    if (search === "first") {
      const fcom = await prisma.kompetisiSup.findFirst({
        orderBy: { createdAt: "desc" },
      });
      if (fcom) {
        firstCom = fcom;
        const freg = await prisma.babakSup.findFirst({
          orderBy: { createdAt: "desc" },
          where: { idKompetisi: fcom?.id },
        });
        firstReg = freg;
        if (freg) {
          const allPVote = await prisma.pVote.findMany({
            where: { idBabak: freg?.id },
          });
          const tms = await prisma.nilaiSup.findMany({
            orderBy: { total: "desc" },
            where: { idBabak: freg?.id },
          });
          if (tms.length > 0) {
            const tops: Props[] = [];
            tms.map((item, idx) => {
              const jmlVotes = allPVote.filter((gl) => gl.idTeam === item.id);
              const itm = {
                id: idx,
                idTeam: item.id,
                logo: item.logo,
                namaTim: item.namaTim,
                jmlVote: jmlVotes.length,
              };
              tops.push(itm);
            });
            allTeams = tops;
          }
          const korV = await prisma.kVote.findMany({
            where: { idBabak: freg?.id },
          });
          kVotes = korV;
        } else {
          allTeams = [];
          kVotes = [];
        }
      } else {
        firstReg = [];
        allTeams = [];
        kVotes = [];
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
      if (reg) {
        const allPVote = await prisma.pVote.findMany({
          where: { idBabak: reg?.id },
        });
        const tms = await prisma.nilaiSup.findMany({
          orderBy: { total: "desc" },
          where: { idBabak: reg?.id },
        });
        if (tms.length > 0) {
          const tops: Props[] = [];
          tms.map((item, idx) => {
            const jmlVotes = allPVote.filter((gl) => gl.idTeam === item.id);
            const itm = {
              id: idx,
              idTeam: item.id,
              logo: item.logo,
              namaTim: item.namaTim,
              jmlVote: jmlVotes.length,
            };
            tops.push(itm);
          });
          allTeams = tops;
        }
        const korV = await prisma.kVote.findMany({
          where: { idBabak: reg?.id },
        });
        kVotes = korV;
      } else {
        allTeams = [];
        kVotes = [];
      }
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
    kVotes,
  });
}
