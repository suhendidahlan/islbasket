import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { imageDokTrans, pemain } from "@prisma/client";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();

  const gambar: imageDokTrans[] = [];
  let akses;
  if (session) {
    if (search) {
      if (search === "all") {
        const trans = await prisma.transaksi.findMany({
          where: {
            idUser: session.user.id,
            jenisProduk: "dokumentasi",
            statusBayar: "Lunas",
          },
        });
        if (trans.length > 0) {
          const gamb: imageDokTrans[] = [];
          trans.map(async (dt) => {
            const pict = await prisma.imageDokTrans.findMany({
              where: { idTransaksi: dt.idTransaksi, isActive: true },
            });
            gambar.push(...pict);
            akses = true;
          });
        } else {
          akses = false;
        }
      } else {
        const trans = await prisma.transaksi.findUnique({
          where: { id: search, idUser: session.user.id },
        });
        if (trans) {
          const pict = await prisma.imageDokTrans.findMany({
            where: { idTransaksi: search, isActive: true },
          });
          gambar.push(...pict);
          akses = true;
        } else {
          akses = false;
        }
      }
    }
  }

  return NextResponse.json({ session, gambar, akses });
}
