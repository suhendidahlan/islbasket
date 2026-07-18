import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("id");
  let transaksi;
  if (query) {
    const trans = await prisma.transaksi.findUnique({
      where: { id: query },
    });
    transaksi = trans;
  }
  const session = await auth();

  return NextResponse.json({
    transaksi,
    session,
  });
}
