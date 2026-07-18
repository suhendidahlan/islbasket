import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search") || "";
  const session = await auth();
  let judul;
  let produk;
  const kategori = await prisma.kategoriProdukSmt.findMany();
  if (query) {
    if (query === "all") {
      const prd = await prisma.produkSmt.findMany({});
      produk = prd;
      judul = "ALL PRODUCTS";
    } else {
      const prd = await prisma.produkSmt.findMany({
        where: { idKategoriSmt: query },
      });
      const jdl = await prisma.kategoriProdukSmt.findUnique({
        where: { id: query },
      });
      produk = prd;
      judul = jdl?.title;
    }
  } else {
    judul = "";
    produk = {};
  }

  return NextResponse.json({ session, produk, kategori, judul });
}
