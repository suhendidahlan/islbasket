import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("idTeam");
  let team;
  let info;
  let transaksi;
  if (query) {
    const teamQuery = await prisma.team.findUnique({
      where: { id: query },
    });
    team = teamQuery;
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
  const paymentTutorial = await prisma.youtube.findMany({
    where: { kategori: "registrasi", title: "payment" },
  });
  const formulir = await prisma.youtube.findMany({
    where: { kategori: "registrasi", title: "formulir" },
  });
  const regulasi = await prisma.dokumen.findMany({
    where: { kategori: "regulasi" },
  });
  const form = await prisma.dokumen.findMany({
    where: { kategori: "formulir" },
  });
  const pay = "payment";
  const payment = await prisma.gambar.findMany({
    where: { kategori: pay },
  });
  const session = await auth();
  let user;
  let role;
  let akses;
  if (session) {
    const usr = await prisma.user.findUnique({
      where: { id: session.user.id },
    });
    user = usr;
    role = usr?.role;
  } else {
    user = {};
    role = "";
  }

  if (role === "user" || role === "admin") {
    akses = true;
  } else {
    akses = false;
  }

  const logo = await prisma.gambar.findMany({
    where: { kategori: "logo", title: "navUtama" },
  });

  return NextResponse.json({
    team,
    info,
    transaksi,
    paymentTutorial,
    formulir,
    regulasi,
    form,
    payment,
    user,
    akses,
    logo,
  });
}
