import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idReg = searchParams.get("idRegional");
  let teams;
  if (idReg) {
    teams = await prisma.teamDance.findMany({
      where: { idBabak: idReg },
    });
  }
  return NextResponse.json({
    teams,
  });
}
