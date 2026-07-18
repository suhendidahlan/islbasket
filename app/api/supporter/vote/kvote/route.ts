import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET() {
  const comp = await prisma.kompetisiSup.findFirst({
    orderBy: { createdAt: "desc" },
  });
  const reg = await prisma.babakSup.findFirst({
    where: { idKompetisi: comp?.id },
    orderBy: { createdAt: "desc" },
  });
  const teams = await prisma.nilaiSup.findMany({
    where: { idBabak: reg?.id },
    orderBy: { createdAt: "desc" },
  });
  const session = await auth();
  let vote;
  let pemain;
  let akses;
  if (session) {
    const vot = await prisma.kVote.findFirst({
      where: { idUser: session?.user.id, idBabak: reg?.id },
      orderBy: { createdAt: "desc" },
    });
    vote = vot;
    const pemains = await prisma.pemainSup.findUnique({
      where: { idUser: session?.user.id },
    });
    pemain = pemains;
    const koor = await prisma.pemainSup.findMany({
      where: { idUser: session.user.id, statusVerif: "lolos" },
    });
    if (koor.length > 0) {
      akses = true;
    } else {
      akses = false;
    }
  } else {
    vote = {};
  }
  return NextResponse.json({ comp, reg, teams, session, vote, pemain, akses });
}
