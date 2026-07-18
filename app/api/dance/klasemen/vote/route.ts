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
          const allPVote = await prisma.danceVote.findMany({
            where: { idBabak: freg?.id },
          });
          const tms = await prisma.teamDance.findMany({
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
      if (reg) {
        const allPVote = await prisma.danceVote.findMany({
          where: { idBabak: reg?.id },
        });
        const tms = await prisma.teamDance.findMany({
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
      } else {
        allTeams = [];
      }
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
