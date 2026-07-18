import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { kategoriTiket, ticket } from "@prisma/client";

export const GET = async (req: NextRequest) => {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("idKategori") || "";
  const catTiket = await prisma.kategoriTiket.findUnique({
    where: { id },
  });
  let sts: string;
  if (catTiket?.seatCat === "seat") {
    const seat = await prisma.nomorSeat.findMany({
      where: { isActive: true, idKategoriTiket: id },
      orderBy: { id: "asc" },
    });
    if (seat.length == 0) {
      sts = "habis";
    } else {
      sts = "tersedia";
    }
  } else {
    const seat = await prisma.nomorSeat.findFirst({
      where: { idKategoriTiket: id },
    });
    if (seat?.jmlNonSeatBeli == seat?.jmlNonSeatJual) {
      sts = "habis";
    } else {
      sts = "tersedia";
    }
  }

  return NextResponse.json({ sts });
};
