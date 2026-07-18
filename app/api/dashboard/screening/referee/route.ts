import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pemain, referee } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idReg = searchParams.get("idRegional") || "";

  let jabatan: referee[];

  const referee = await prisma.referee.findMany({
    where: { idRegional: idReg, email: { not: "" } },
    orderBy: { id: "asc" },
  });

  if (referee.length > 0) {
    const ply = referee.filter((obj, i, arr) => {
      return arr.findIndex((dt) => dt.jabatan === obj.jabatan) === i;
    });
    jabatan = ply;
  } else {
    jabatan = [];
  }

  return NextResponse.json({ referee, jabatan });
}
