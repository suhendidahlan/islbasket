import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET() {
  const session = await auth();
  const regulasi = await prisma.dokumen.findMany({
    orderBy: { createdAt: "desc" },
    where: { kategori: "regulasi" },
  });

  return NextResponse.json({ regulasi, session });
}
