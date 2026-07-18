import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { pemainSup } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("idTeam");
  let team;
  let pemain;
  let jabatan;
  let posPemain;
  let posOfficial;

  if (query) {
    team = await prisma.team.findUnique({
      where: { id: query },
    });
    const pmn = await prisma.pemain.findMany({
      where: { idTeam: query },
    });
    const jab = await prisma.jabatan.findMany();
    pemain = pmn;
    if (pmn.length > 0) {
      const ply = pmn.filter((obj, i, arr) => {
        return arr.findIndex((dt) => dt.posisi === obj.posisi) === i;
      });
      jabatan = ply;
      posPemain = jab.filter((pos) => pos.kategori === "pemain");
      posOfficial = jab.filter((pos) => pos.kategori === "official");
    } else {
      jabatan = [];
      posPemain = [];
      posOfficial = [];
    }
  }

  return NextResponse.json({
    team,
    pemain,
    jabatan,
    posPemain,
    posOfficial,
  });
}
