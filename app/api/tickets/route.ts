import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { getDataYoutubeTicket } from "@/components/dashboard/youtube/data";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();

  let firstCom;
  let firstReg;
  let myDays;
  let noTan;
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
      const mday = await prisma.hariKe.findMany({
        orderBy: { createdAt: "desc" },
        where: { idRegional: firstReg?.id },
      });
      myDays = mday;
      const nt = await prisma.nomorTanding.findMany({
        orderBy: { createdAt: "desc" },
        where: { idRegional: firstReg?.id },
      });
      noTan = nt;
    } else {
      const reg = await prisma.kategoriRegional.findUnique({
        where: { id: search },
      });
      firstReg = reg;
      const fcom = await prisma.kompetisi.findUnique({
        where: { id: reg?.idKompetisi },
      });
      firstCom = fcom;
      const mday = await prisma.hariKe.findMany({
        orderBy: { createdAt: "desc" },
        where: { idRegional: reg?.id },
      });
      myDays = mday;
      const nt = await prisma.nomorTanding.findMany({
        orderBy: { createdAt: "desc" },
        where: { idRegional: reg?.id },
      });
      noTan = nt;
    }
  } else {
    const fcom = await prisma.kompetisi.findFirst({
      orderBy: { createdAt: "desc" },
    });
    firstCom = fcom;
    const freg = await prisma.kategoriRegional.findFirst({
      orderBy: { createdAt: "desc" },
      where: { idKompetisi: firstCom?.id },
    });
    firstReg = freg;
    const mday = await prisma.hariKe.findMany({
      orderBy: { createdAt: "desc" },
      where: { idRegional: firstReg?.id },
    });
    myDays = mday;
    const nt = await prisma.nomorTanding.findMany({
      orderBy: { createdAt: "desc" },
      where: { idRegional: firstReg?.id },
    });
    noTan = nt;
  }

  const allCom = await prisma.kompetisi.findMany({
    orderBy: { createdAt: "asc" },
  });
  const allReg = await prisma.kategoriRegional.findMany({
    orderBy: { createdAt: "desc" },
  });
  const allMatches = await prisma.pertandingan.findMany({
    orderBy: { createdAt: "desc" },
    where: { idRegional: firstReg?.id, tiketIsActive: true },
  });

  const tutorial = await getDataYoutubeTicket("order");

  return NextResponse.json({
    session,
    allCom,
    firstCom,
    allReg,
    firstReg,
    noTan,
    myDays,
    allMatches,
    tutorial,
  });
}
