import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("idTeam");
  let team;
  let info;
  if (query) {
    const teamQuery = await prisma.vendorDok.findUnique({
      where: { id: query },
    });
    team = teamQuery;

    const infoQuery = await prisma.infoRegis.findMany({
      where: { kategori: "dokumentasi" },
      orderBy: { createdAt: "asc" },
    });
    info = infoQuery;
  }

  const session = await auth();
  const user = session?.user;

  const logo = await prisma.gambar.findMany({
    where: { kategori: "logo", title: "navUtama" },
  });

  return NextResponse.json({
    team,
    info,
    user,
    logo,
  });
}
