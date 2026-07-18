import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { pertandingan } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idVendor = searchParams.get("idVendor");
  const session = await auth();
  let user;
  let role;
  let akses;
  let logo;

  //
  const pertandingan: pertandingan[] = [];
  let allItems;
  let vendor;
  let pemainDok;

  if (idVendor) {
    const vend = await prisma.vendorDok.findUnique({
      where: { id: idVendor },
    });
    vendor = vend;
    pemainDok = await prisma.pemainDok.findMany({
      where: { idVendor, statusVerif: "Lolos" },
    });
    const items = await prisma.imageDok.findMany({
      where: { idVendor, isActive: false },
    });
    allItems = items;
    const prtItems = items.filter((obj, i, arr) => {
      return (
        arr.findIndex((dt) => dt.idPertandingan === obj.idPertandingan) === i
      );
    });
    if (prtItems.length > 0) {
      const matches = await prisma.pertandingan.findMany({
        where: { idRegional: vend?.idRegional },
      });
      const prt: pertandingan[] = [];
      prtItems.map((dt) => {
        const myPrt = matches.filter((mt) => mt.id === dt.idPertandingan)[0];
        pertandingan.push(myPrt);
      });
    }
    if (session) {
      const pmn = await prisma.pemainDok.findMany({
        where: { idVendor },
      });
      if (pmn.length > 0) {
        const myPmn = pmn.filter((dt) => dt.idUser === session.user.id);
        if (myPmn.length > 0 || session.user.role === "admin") {
          akses = true;
        } else {
          akses = false;
        }
      } else {
        akses = false;
      }
    } else {
      akses = false;
    }
  }

  return NextResponse.json({
    pertandingan,
    allItems,
    session,
    vendor,
    pemainDok,
    akses,
  });
}
