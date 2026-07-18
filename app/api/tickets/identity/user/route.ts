import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { ticket } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idTransaksi = searchParams.get("idTransaksi") || "";
  const idPertandingan = searchParams.get("idPertandingan") || "";
  const session = await auth();

  let transaksi;
  let ticket: ticket[];
  if (session) {
    const trans = await prisma.transaksi.findUnique({
      where: { id: idTransaksi },
    });
    transaksi = trans;
    const ticketing = await prisma.ticket.findMany({
      where: { idTransaksi },
    });
    ticket = ticketing;
  } else {
    transaksi = {};
    ticket = [];
  }
  const allKategoriTiket = await prisma.kategoriTiket.findMany();
  const pertandingan = await prisma.pertandingan.findUnique({
    where: { id: idPertandingan },
  });

  return NextResponse.json({
    session,
    transaksi,
    ticket,
    allKategoriTiket,
    pertandingan,
  });
}
