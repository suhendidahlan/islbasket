import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search") || "";

  const logo = await prisma.gambar.findMany({
    where: { kategori: "logo", title: query },
  });

  return NextResponse.json({ logo });
}
