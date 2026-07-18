import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cartDok, imageDokTrans, pemain } from "@prisma/client";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();

  let match;
  let gambar;
  let cart: cartDok[];
  let myPict: imageDokTrans[];
  if (search) {
    const prt = await prisma.pertandingan.findUnique({
      where: { id: search },
    });
    match = prt;
    if (match) {
      gambar = await prisma.imageDok.findMany({
        where: { idPertandingan: match.id, isActive: true },
      });
    }
  }
  if (session) {
    cart = await prisma.cartDok.findMany({
      where: { idUser: session.user.id, isActive: true },
    });
    myPict = await prisma.imageDokTrans.findMany({
      where: { idUser: session.user.id, isActive: true },
    });
  } else {
    cart = [];
    myPict = [];
  }

  return NextResponse.json({ session, match, gambar, cart, myPict });
}
