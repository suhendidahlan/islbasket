import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { transaksi, User } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;

  //
  let transaksi: transaksi[];
  let transaksiRefund: transaksi[];
  const allTrans = await prisma.transaksi.findMany({
    where: { jenisProduk: "ticket", metodeBayar: "cash" },
  });
  if (allTrans) {
    transaksi = allTrans.filter((tr) => tr.statusBayar === "Lunas");
    transaksiRefund = allTrans.filter((rf) => rf.statusBayar === "Refund");
  } else {
    transaksi = [];
    transaksiRefund = [];
  }

  const pel = await prisma.user.findMany({
    where: { role: "pelunas" },
  });
  const adm = await prisma.user.findMany({
    where: { role: "admin" },
  });
  let pelunas = [...pel, ...adm];

  return NextResponse.json({
    transaksi,
    transaksiRefund,
    pelunas,
  });
}
