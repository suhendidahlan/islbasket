import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("idRegional");
  const session = await auth();

  let firstCom;
  let firstReg;
  let myDays;
  let noTan;
  let allMatches;
  if (search) {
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
      where: { idRegional: search },
    });
    myDays = mday;
    const nt = await prisma.nomorTanding.findMany({
      orderBy: { createdAt: "desc" },
      where: { idRegional: search },
    });
    noTan = nt;
    allMatches = await prisma.pertandingan.findMany({
      orderBy: { createdAt: "desc" },
      where: { idRegional: search },
    });
  }

  let akses;

  if (session) {
    if (session.user.role === "admin") {
      akses = true;
    } else {
      akses = false;
    }
  } else {
    akses = false;
  }

  return NextResponse.json({
    akses,
    firstCom,
    firstReg,
    noTan,
    myDays,
    allMatches,
    session,
  });
}
