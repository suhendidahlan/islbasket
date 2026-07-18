import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("id");
  let transaksi;
  let items;
  if (query) {
    transaksi = await prisma.transaksi.findUnique({
      where: { id: query },
    });
    items = await prisma.imageDokTrans.findMany({
      where: { idTransaksi: query, isActive: true },
    });
  }
  const session = await auth();

  return NextResponse.json({
    transaksi,
    session,
    items,
  });
}
