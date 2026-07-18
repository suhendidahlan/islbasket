import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const page = parseInt(searchParams.get("page") || "1");
  const perPage = parseInt(searchParams.get("perPage") || "1");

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

  if (role === "admin") {
    akses = true;
  } else {
    akses = false;
  }

  const start = (page - 1) * perPage;
  const artikel = await prisma.artikel.findMany({});
  const result = await prisma.artikel.findMany({
    take: perPage,
    skip: start,
  });
  const artikelPag = result;
  const totalArtikel = parseInt(artikel.length.toString() || "0");

  return NextResponse.json({ user, akses, artikel, artikelPag, totalArtikel });
}
