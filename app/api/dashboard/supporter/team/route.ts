import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  const session = await auth();
  const kategori = await prisma.jabatan.findMany({
    where: { kategori: "supporter" },
  });
  let team;
  let jabatan;
  let pemain;
  if (query) {
    team = await prisma.nilaiSup.findUnique({
      where: { id: query },
    });
    const player = await prisma.pemainSup.findMany({
      where: { idTeam: query },
    });
    jabatan = player.filter((obj, i, arr) => {
      return arr.findIndex((dt) => dt.jabatan === obj.jabatan) === i;
    });
    pemain = player;
  }

  return NextResponse.json({
    session,
    team,
    kategori,
    jabatan,
    pemain,
  });
}
