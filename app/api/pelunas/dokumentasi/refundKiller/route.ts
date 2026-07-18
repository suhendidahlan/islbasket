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
      const myTiket = await prisma.imageDokTrans.findMany({
        where: { idTransaksi: myTrans.id, isActive: true },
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
          await prisma.imageDokTrans.deleteMany({
            where: { idTransaksi: myTrans.id },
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
