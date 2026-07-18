import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pemain } from "@prisma/client";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();

  let match;
  let gambar;
  let pemain;
  let akses;
  if (search) {
    match = await prisma.pertandingan.findUnique({
      where: { id: search },
    });
    if (session) {
      const me = await prisma.pemainDok.findUnique({
        where: { idUser: session.user.id },
      });
      if (me) {
        gambar = await prisma.imageDok.findMany({
          where: { idPemain: me.id, idPertandingan: search, isActive: false },
        });
        akses = true;
      } else {
        akses = false;
      }
      pemain = me;
    } else {
      akses = false;
    }
  }

  return NextResponse.json({ session, match, gambar, pemain, akses });
}
