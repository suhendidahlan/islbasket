import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("idBabak");

  let comp;
  let reg;
  let teams;
  if (query) {
    const babak = await prisma.babakDance.findUnique({
      where: { id: query },
    });
    reg = babak;
    const cmp = await prisma.kompetisiDance.findUnique({
      where: { id: babak?.idKompetisi },
    });
    comp = cmp;
    reg = babak;
    const tm = await prisma.teamDance.findMany({
      where: { idBabak: babak?.id },
    });
    teams = tm;
  }

  const session = await auth();
  let vote;
  if (session) {
    const vot = await prisma.danceVote.findFirst({
      where: { idUser: session?.user.id, idBabak: reg?.id },
      orderBy: { createdAt: "desc" },
    });
    vote = vot;
  } else {
    vote = {};
  }
  return NextResponse.json({ comp, reg, teams, session, vote });
}
