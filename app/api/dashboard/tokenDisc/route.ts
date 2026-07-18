import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idCity = searchParams.get("idCity") || "";
  const idCompany = searchParams.get("idCompany") || "";
  const session = await auth();

  const token = await prisma.tokenDisc.findMany();
  const items = await prisma.itemsTokenDisc.findMany();
  const allProduk = await prisma.produk.findMany();

  return NextResponse.json({
    token,
    items,
    allProduk,
  });
}
