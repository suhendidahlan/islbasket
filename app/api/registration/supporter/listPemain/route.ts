import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { pemainSup } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("idTeam");
  let pemain;
  let jabatan;

  if (query) {
    const pmn = await prisma.pemainSup.findMany({
      where: { idTeam: query },
    });
    pemain = pmn;
    if (pmn.length > 0) {
      const ply = pmn.filter((obj, i, arr) => {
        return arr.findIndex((dt) => dt.jabatan === obj.jabatan) === i;
      });
      jabatan = ply;
    } else {
      jabatan = [];
    }
  }

  return NextResponse.json({
    pemain,
    jabatan,
  });
}
