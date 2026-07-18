import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { getDataKetentuanUmum } from "@/components/dashboard/ticket/ketentuan/data";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id");

  const session = await auth();
  let item;
  let competition;
  let regional;
  let noTanding;
  let ticketCat;
  let venue;
  if (id) {
    const prt = await prisma.pertandingan.findUnique({
      where: { id },
    });
    item = prt;
    const comp = await prisma.kompetisi.findUnique({
      where: { id: prt?.idKompetisi },
    });
    competition = comp?.title + ` TICKET`;
    const reg = await prisma.kategoriRegional.findUnique({
      where: { id: prt?.idRegional },
    });
    regional = `Regional : ` + reg?.title;
    const tand = await prisma.nomorTanding.findUnique({
      where: { id: prt?.idNomorTanding },
    });
    noTanding = tand;
    const kat = await prisma.kategoriTiket.findMany({
      where: { idPertandingan: id },
    });
    ticketCat = kat;
    const first = await prisma.kategoriTiket.findFirst({
      where: { idPertandingan: id },
    });
    if (first) {
      const ven = await prisma.venueTiket.findUnique({
        where: { id: first?.idVenueTiket },
      });
      venue = ven?.gambar;
    } else {
      venue = "";
    }
  }
  const ketentuanTiket = await getDataKetentuanUmum();
  return NextResponse.json({
    session,
    item,
    competition,
    regional,
    noTanding,
    ketentuanTiket,
    ticketCat,
    venue,
  });
}
