import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id");
  let user;
  if (id) {
    const usr = await prisma.user.findUnique({
      where: { id },
    });
    user = usr;
  } else {
    user = {};
  }
  const gambar = await prisma.gambar.findMany({
    where: { kategori: "register" },
  });

  return NextResponse.json({ user, gambar });
}
