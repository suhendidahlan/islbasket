import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

interface Props {
  id: string;
  idKompetisi: string;
  logo: string;
  title: string;
  jenis: string;
}

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const jenis = searchParams.get("jenis");
  const idKompetisi = searchParams.get("idKompetisi");
  const session = await auth();
  const regional: Props[] = [];
  if (jenis) {
    if (jenis === "main") {
      if (idKompetisi) {
        const reg = await prisma.kategoriRegional.findMany({
          where: { idKompetisi },
        });
        reg.map((item) => {
          const region = {
            id: item.id,
            idKompetisi: item.idKompetisi,
            logo: item.poster,
            title: item.title,
            jenis: jenis,
          };
          regional.push(region);
        });
      }
    } else if (jenis === "supporter") {
      if (idKompetisi) {
        const reg = await prisma.babakSup.findMany({
          where: { idKompetisi },
        });
        reg.map((item) => {
          const region = {
            id: item.id,
            idKompetisi: item.idKompetisi,
            logo: item.poster,
            title: item.title,
            jenis: jenis,
          };
          regional.push(region);
        });
      }
    } else if (jenis === "dance") {
      if (idKompetisi) {
        const reg = await prisma.babakDance.findMany({
          where: { idKompetisi },
        });
        reg.map((item) => {
          const region = {
            id: item.id,
            idKompetisi: item.idKompetisi,
            logo: item.logo,
            title: item.title,
            jenis: jenis,
          };
          regional.push(region);
        });
      }
    }
  }

  return NextResponse.json({
    session,
    regional,
  });
}
