import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idReg = searchParams.get("idRegional");
  let nomorTanding;
  let teams;
  if (idReg) {
    nomorTanding = await prisma.nomorTanding.findMany({
      where: { idRegional: idReg },
    });
    teams = await prisma.team.findMany({
      where: { idRegional: idReg },
    });
  }
  return NextResponse.json({
    nomorTanding,
    teams,
  });
}
