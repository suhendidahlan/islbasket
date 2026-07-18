import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pemainSup } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idTeam = searchParams.get("idTeam") || "";

  let jabatan: pemainSup[];

  const pemainSup = await prisma.pemainSup.findMany({
    where: { idTeam, email: { not: "" } },
    orderBy: { id: "asc" },
  });

  if (pemainSup.length > 0) {
    const ply = pemainSup.filter((obj, i, arr) => {
      return arr.findIndex((dt) => dt.jabatan === obj.jabatan) === i;
    });
    jabatan = ply;
  } else {
    jabatan = [];
  }

  return NextResponse.json({ pemainSup, jabatan });
}
