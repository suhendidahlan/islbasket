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
  if (search) {
    match = await prisma.pertandingan.findUnique({
      where: { id: search },
    });
    gambar = await prisma.imageDok.findMany({
      where: { idPertandingan: search },
    });
  }

  let akses;

  if (session) {
    if (session.user.role === "admin") {
      akses = true;
    } else {
      akses = false;
    }
  } else {
    akses = false;
  }

  return NextResponse.json({ akses, match, gambar, session });
}
