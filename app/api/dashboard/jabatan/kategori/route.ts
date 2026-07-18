import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  let jabatan;
  const query = searchParams.get("search");
  if (query) {
    jabatan = await prisma.jabatan.findMany({
      where: { kategori: query },
    });
  }

  return NextResponse.json({
    jabatan,
  });
}
