import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idTrans = searchParams.get("idTrans");
  let res;
  if (idTrans) {
    const myTiket = await prisma.imageDokTrans.findMany({
      where: { idTransaksi: idTrans },
    });
    if (myTiket) {
      try {
        await prisma.transaksi.update({
          data: {
            statusBayar: "Refund",
          },
          where: {
            id: idTrans,
          },
        });
        await prisma.imageDokTrans.deleteMany({
          where: { idTransaksi: idTrans, isActive: true },
        });
      } catch (error) {
        res = "failed";
      }
      res = "success";
    } else {
      res = "no ticket";
    }
  } else {
    res = "no trans";
  }

  return NextResponse.json({
    res,
  });
}
