import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idTrans = searchParams.get("idTrans");
  let res;
  if (idTrans) {
    const myTrans = await prisma.transaksi.findUnique({
      where: { idTransaksi: idTrans },
    });
    if (myTrans) {
      const myTiket = await prisma.ticket.findMany({
        where: { idTransaksi: myTrans.id },
      });
      if (myTiket) {
        try {
          await prisma.transaksi.update({
            data: {
              statusBayar: "Refund",
            },
            where: {
              id: myTrans.id,
            },
          });
          myTiket.map(async (item) => {
            const catTiket = await prisma.kategoriTiket.findUnique({
              where: { id: item.idKategoriTiket },
            });
            const seat = await prisma.nomorSeat.findUnique({
              where: { id: item.idSeat },
            });
            if (seat) {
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
            }
          });
          await prisma.ticket.updateMany({
            where: { idTransaksi: myTrans.id },
            data: { statusBayar: "Refund", isActive: false },
          });
        } catch (error) {
          res = "failed";
        }
        res = "success";
      } else {
        res = "no ticket";
      }
    }
  } else {
    res = "no trans";
  }

  return NextResponse.json({
    res,
  });
}
