import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("idTeam");
  let team;
  let ketua;
  let wakil;
  let picTiket;
  let info;
  let transaksi;
  if (query) {
    const teamQuery = await prisma.nilaiSup.findUnique({
      where: { id: query },
    });
    team = teamQuery;
    const pemainQuery = await prisma.pemainSup.findMany({
      where: { idTeam: team?.id, jabatan: "ketua" },
      orderBy: { id: "asc" },
    });
    ketua = pemainQuery;
    const officialQuery = await prisma.pemainSup.findMany({
      where: { idTeam: team?.id, jabatan: "wakil" },
      orderBy: { id: "asc" },
    });
    wakil = officialQuery;
    const picQuery = await prisma.pemainSup.findMany({
      where: { idTeam: team?.id, jabatan: "tiket" },
      orderBy: { id: "asc" },
    });
    picTiket = picQuery;
    const infoQuery = await prisma.infoRegis.findMany({
      where: { kategori: "akun" },
      orderBy: { createdAt: "asc" },
    });
    info = infoQuery;
    const trans = await prisma.transaksi.findMany({
      where: {
        idProduk: query,
        statusBayar: "Lunas",
      },
    });
    transaksi = trans;
  }
  const formulir = await prisma.youtube.findMany({
    where: { kategori: "registrasi", title: "formulir" },
  });
  const regulasi = await prisma.dokumen.findMany({
    where: { kategori: "regulasi" },
  });
  const session = await auth();
  const user = session?.user;

  const logo = await prisma.gambar.findMany({
    where: { kategori: "logo", title: "navUtama" },
  });

  return NextResponse.json({
    team,
    ketua,
    wakil,
    picTiket,
    info,
    transaksi,
    user,
    formulir,
    regulasi,
    logo,
  });
}
