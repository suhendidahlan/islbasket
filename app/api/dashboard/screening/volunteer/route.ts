import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pemain, referee, volunteer } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idReg = searchParams.get("idRegional") || "";

  let jabatan: volunteer[];

  const volunteer = await prisma.volunteer.findMany({
    where: { idRegional: idReg, email: { not: "" } },
    orderBy: { id: "asc" },
  });

  if (volunteer.length > 0) {
    const ply = volunteer.filter((obj, i, arr) => {
      return arr.findIndex((dt) => dt.jabatan === obj.jabatan) === i;
    });
    jabatan = ply;
  } else {
    jabatan = [];
  }

  return NextResponse.json({ volunteer, jabatan });
}
