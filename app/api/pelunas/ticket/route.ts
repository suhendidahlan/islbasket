import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  const idUser = searchParams.get("idUser");
  let res;
  if (query) {
    const trans = await prisma.transaksi.findUnique({
      where: { idTransaksi: query, jenisProduk: "ticket" },
    });
    if (trans) {
      if (idUser) {
        try {
          await prisma.transaksi.update({
            data: {
              statusBayar: "Lunas",
              pelunas: idUser,
            },
            where: { idTransaksi: query },
          });
          await prisma.ticket.updateMany({
            data: { isActive: true, pelunas: idUser, statusBayar: "Lunas" },
            where: { idTransaksi: trans.id },
          });
          res = "success";
        } catch (error) {
          res = "failed";
        }
      } else {
        res = "no user";
      }
    } else {
      res = "no trans";
    }
  } else {
    res = "no query";
  }

  return NextResponse.json({ res });
}
