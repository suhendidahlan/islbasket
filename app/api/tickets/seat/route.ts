import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const GET = async (req: NextRequest) => {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("search") || "";
  const catTiket = await prisma.kategoriTiket.findUnique({
    where: { id },
  });
  const venue = await prisma.venueTiket.findUnique({
    where: { id: catTiket?.idVenueTiket },
  });
  const seat = await prisma.nomorSeat.findMany({
    where: { idKategoriTiket: id },
    orderBy: { id: "asc" },
  });

  return NextResponse.json({ seat, venue, catTiket });
};
