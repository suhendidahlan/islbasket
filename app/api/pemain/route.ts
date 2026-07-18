import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pemain } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const page = parseInt(searchParams.get("page") || "1");
  const perPage = parseInt(searchParams.get("perPage") || "1");

  const start = (page - 1) * perPage;
  const pemain = await prisma.pemain.findMany({
    where: { statusVerif: "lolos" },
  });
  const result = await prisma.pemain.findMany({
    where: { statusVerif: "lolos" },
    orderBy: { createdAt: "desc" },
    take: perPage,
    skip: start,
  });
  const pemainPag = result;
  const totalPemain = parseInt(pemain.length.toString() || "0");

  return NextResponse.json({ pemain, pemainPag, totalPemain });
}
