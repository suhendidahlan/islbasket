import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { pemainSup } from "@prisma/client";
import { getFile, getFilePrivate } from "@/lib/s3client/s3client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("idTeam");
  let pemain;
  let jabatan;
  let posPemain;
  let posOfficial;

  const bucket = `${process.env.NEO_STORAGE_BUCKET}`;

  if (query) {
    const pmn = await prisma.pemain.findMany({
      where: { idTeam: query },
    });
    const jab = await prisma.jabatan.findMany();
    pemain = pmn;
    if (pmn.length > 0) {
      const ply = pmn.filter((obj, i, arr) => {
        return arr.findIndex((dt) => dt.jabatan === obj.jabatan) === i;
      });
      jabatan = ply;
      posPemain = jab.filter((pos) => pos.kategori === "pemain");
      posOfficial = jab.filter((pos) => pos.kategori === "official");
    } else {
      jabatan = [];
      posPemain = [];
      posOfficial = [];
    }
  }

  return NextResponse.json({
    pemain,
    jabatan,
    posPemain,
    posOfficial,
  });
}
