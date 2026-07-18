import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  let region;
  if (query) {
    const reg = await prisma.kategoriRegional.findMany({
      orderBy: { createdAt: "desc" },
      where: { idKompetisi: query },
    });
    region = reg;
  }
  return NextResponse.json({ region });
}
