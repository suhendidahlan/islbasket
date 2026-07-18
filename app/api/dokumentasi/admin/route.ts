import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { pertandingan } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idRegional = searchParams.get("idRegional");
  const session = await auth();

  let akses;
  let logo;
  if (session) {
    if (session.user.role === "admin") {
      akses = true;
    } else {
      akses = false;
    }
  } else {
    akses = false;
  }

  //
  let allItems;
  let vendor;

  if (idRegional) {
    vendor = await prisma.vendorDok.findMany({
      where: { idRegional },
    });
    allItems = await prisma.imageDokTrans.findMany({
      where: { idRegional, isActive: true },
    });
  }
  const transaksi = await prisma.transaksi.findMany({
    where: {
      jenisProduk: "dokumentasi",
      statusBayar: "Lunas",
    },
  });

  return NextResponse.json({
    allItems,
    transaksi,
    session,
    vendor,
    akses,
  });
}
