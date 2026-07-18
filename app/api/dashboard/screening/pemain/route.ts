import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pemain } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id") || "";

  const pemain = await prisma.pemain.findMany({
    where: { idTeam: id, email: { not: "" } },
    orderBy: { id: "asc" },
  });

  const team = await prisma.team.findUnique({
    where: { id },
  });

  const posPemain = await prisma.jabatan.findMany({
    where: { kategori: "pemain" },
  });

  return NextResponse.json({ pemain, team, posPemain });
}
