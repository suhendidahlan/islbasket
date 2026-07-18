import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { pemainSup } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("idRegional");
  let pemain;
  let jabatan;

  if (query) {
    const pmn = await prisma.volunteer.findMany({
      where: { idRegional: query },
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
  const logo = await prisma.gambar.findMany({
    where: { kategori: "logo", title: "navUtama" },
  });

  return NextResponse.json({
    pemain,
    jabatan,
    logo,
  });
}
