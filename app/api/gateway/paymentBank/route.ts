import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const GET = async (req: NextRequest) => {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id") || "";
  const gambar = await prisma.gambar.findMany({
    where: { kategori: id },
  });

  return NextResponse.json({ gambar });
};
