import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pemain } from "@prisma/client";
import { auth } from "@/auth";

export async function POST(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idUser = searchParams.get("idUser");
  const { myView } = await req.json();

  let res;
  let myCart;
  if (idUser && myView) {
    try {
      await prisma.cartDok.create({
        data: {
          idKompetisi: myView.idKompetisi,
          idRegional: myView.idRegional,
          idNomorTanding: myView.idNomorTanding,
          idBabak: myView.idBabak,
          idHari: myView.idHari,
          idPertandingan: myView.idPertandingan,
          idVendor: myView.idVendor,
          gambar: myView.gambar,
          keyGambar: myView.keyGambar,
          idUser,
          idImage: myView.id,
          harga: myView.harga,
          isActive: true,
        },
      });
      res = "success";
      myCart = await prisma.cartDok.findMany({
        where: { idUser },
      });
    } catch (error) {
      res = "failed";
    }
  }

  return NextResponse.json({ res, myCart });
}
