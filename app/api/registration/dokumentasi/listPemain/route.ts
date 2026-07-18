import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { pemainSup } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("idTeam");
  let pemain;

  if (query) {
    const pmn = await prisma.pemainDok.findMany({
      where: { idVendor: query },
    });
    pemain = pmn;
  }

  return NextResponse.json({
    pemain,
  });
}
