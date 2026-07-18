import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search") || "";
  const session = await auth();

  const produk = await prisma.produkSmt.findUnique({
    where: { id: query },
  });

  return NextResponse.json({ session, produk });
}
