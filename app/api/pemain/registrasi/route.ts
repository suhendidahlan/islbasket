import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { jabatan, pemain } from "@prisma/client";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idUser = searchParams.get("idUser") || "";
  const session = await auth();
  const user = session ? session.user : {};
  let role;
  let pemain;
  let posPemain: jabatan[];
  if (session) {
    role = session.user.role;
    const player = await prisma.pemain.findUnique({
      where: { idUser },
    });
    pemain = player;
    posPemain = await prisma.jabatan.findMany({
      where: { kategori: "pemain" },
    });
  } else {
    role = "user";
    pemain = {};
    posPemain = [];
  }

  return NextResponse.json({ session, role, user, pemain, posPemain });
}
