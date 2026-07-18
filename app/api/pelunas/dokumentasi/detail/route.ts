import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { pertandingan } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idUser = searchParams.get("idUser");
  const session = await auth();
  let user;
  let role;
  let akses;
  let logo;
  if (session) {
    const usr = await prisma.user.findUnique({
      where: { id: session.user.id },
    });
    user = usr;
    role = usr?.role;
    const pict = await prisma.gambar.findMany({
      where: { kategori: "logo", title: "navUtama" },
    });
    logo = pict[0];
  } else {
    user = {};
    role = "";
  }

  if (role === "admin" || role === "pelunas") {
    akses = true;
  } else {
    akses = false;
  }
  //
  let pertandingan;
  let transaksi;
  let transaksiRefund;
  let allItems;

  if (idUser) {
    const allMatches = await prisma.pertandingan.findMany({});
    const items = await prisma.imageDokTrans.findMany({
      where: { pelunas: idUser, isActive: true },
    });
    allItems = items;
    const myItm = items.filter((obj, i, arr) => {
      return (
        arr.findIndex((dt) => dt.idPertandingan === obj.idPertandingan) === i
      );
    });
    if (myItm.length > 0) {
      const prt: pertandingan[] = [];
      myItm.map((dt) => {
        const myPrt = allMatches.filter((mt) => mt.id === dt.idPertandingan)[0];
        prt.push(myPrt);
      });
      pertandingan = prt;
    }
    const allTrans = await prisma.transaksi.findMany({
      where: { jenisProduk: "dokumentasi", pelunas: idUser },
    });
    transaksi = allTrans.filter((tr) => tr.statusBayar === "Lunas");
    transaksiRefund = allTrans.filter((rf) => rf.statusBayar === "Refund");
  }

  return NextResponse.json({
    user,
    akses,
    logo,
    pertandingan,
    transaksi,
    transaksiRefund,
    allItems,
  });
}
