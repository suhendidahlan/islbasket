import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pemain } from "@prisma/client";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idTrans = searchParams.get("idTrans");
  const session = await auth();

  let transaksi;
  let items;
  if (idTrans) {
    transaksi = await prisma.transaksi.findUnique({
      where: { id: idTrans },
    });
    items = await prisma.imageDokTrans.findMany({
      where: { idTransaksi: idTrans },
    });
  }

  return NextResponse.json({ session, transaksi, items });
}
