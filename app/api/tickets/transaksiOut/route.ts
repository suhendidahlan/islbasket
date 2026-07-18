import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { kategoriTiket, ticket } from "@prisma/client";
import { redirect } from "next/navigation";

export const GET = async (req: NextRequest) => {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("search") || "";
  await prisma.transaksi.update({
    where: { id },
    data: {
      statusBayar: "Out of Order",
    },
  });
  const tickets = await prisma.ticket.findMany({
    where: { idTransaksi: id },
  });
  tickets.map(async (item) => {
    const catTiket = await prisma.kategoriTiket.findUnique({
      where: { id: item.idKategoriTiket },
    });
    const seat = await prisma.nomorSeat.findUnique({
      where: { id: item.idSeat },
    });
    if (!seat) redirect("/");
    if (catTiket?.seatCat === "seat") {
      await prisma.nomorSeat.update({
        data: { isActive: true },
        where: { id: item.idSeat },
      });
    } else {
      await prisma.nomorSeat.update({
        data: { jmlNonSeatBeli: seat.jmlNonSeatBeli - 1 },
        where: { id: item.idSeat },
      });
    }
  });
  await prisma.ticket.deleteMany({
    where: { idTransaksi: id },
  });

  return NextResponse.json({});
};
