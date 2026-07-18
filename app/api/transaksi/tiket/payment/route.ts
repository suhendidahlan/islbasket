import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();
  let transaksi;
  let tickets;
  let jmlTiket;
  if (search) {
    const trans = await prisma.transaksi.findUnique({
      where: { id: search },
    });
    transaksi = trans;
    const tick = await prisma.ticket.findMany({
      where: { idTransaksi: search },
    });
    const tks = tick[0];
    tickets = tks;
    jmlTiket = tick.length;
  }

  return NextResponse.json({ session, transaksi, tickets, jmlTiket });
}
