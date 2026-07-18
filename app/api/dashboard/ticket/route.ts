import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import {
  hariKe,
  kategoriTiket,
  nomorSeat,
  nomorTanding,
  pertandingan,
  ticket,
  venueTiket,
} from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idReg = searchParams.get("idReg");
  let hari: hariKe[];
  let matches: pertandingan[];
  let allTickets: ticket[];
  let noTan: nomorTanding[];
  let catTiket: kategoriTiket[];
  let seats: nomorSeat[];
  let venueTiket: venueTiket[];
  if (idReg) {
    const day = await prisma.hariKe.findMany({
      where: { idRegional: idReg },
    });
    hari = day;
    const prt = await prisma.pertandingan.findMany({
      where: { idRegional: idReg },
    });
    matches = prt;
    const tikets = await prisma.ticket.findMany({
      where: { idRegional: idReg },
    });
    allTickets = tikets;
    const tanding = await prisma.nomorTanding.findMany({
      where: { idRegional: idReg },
    });
    noTan = tanding;
    const kat = await prisma.kategoriTiket.findMany({
      where: { idRegional: idReg },
    });
    catTiket = kat;
    const kursi = await prisma.nomorSeat.findMany({
      where: { idRegional: idReg },
    });
    seats = kursi;
    const venue = await prisma.venueTiket.findMany({
      where: { idRegional: idReg },
    });
    venueTiket = venue;
  } else {
    hari = [];
    matches = [];
    noTan = [];
    catTiket = [];
    seats = [];
    venueTiket = [];
    allTickets = [];
  }

  const kill = `${process.env.KILL_CODE_TICKET}`;

  return NextResponse.json({
    hari,
    matches,
    allTickets,
    noTan,
    catTiket,
    seats,
    venueTiket,
    kill,
  });
}
