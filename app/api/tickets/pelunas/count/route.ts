import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const email = searchParams.get("email") || "";

  const listTransaksi = await prisma.transaksi.findMany({
    where: { pelunas: email, statusBayar: "Lunas", jenisProduk: "ticket" },
    orderBy: { id: "asc" },
  });

  return NextResponse.json({ listTransaksi });
}
