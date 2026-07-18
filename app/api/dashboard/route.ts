import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  const session = await auth();
  const transaksi = await prisma.transaksi.findMany({
    where: { statusBayar: "Lunas" },
    orderBy: { createdAt: "desc" },
  });

  const tickets = await prisma.ticket.findMany({
    where: { statusBayar: "Lunas" },
    orderBy: { createdAt: "desc" },
  });

  const teams = await prisma.team.findMany({
    where: { statusVerif: "lolos" },
  });

  const players = await prisma.pemain.findMany({
    where: { statusVerif: "lolos" },
  });

  const users = await prisma.user.findMany({
    where: { isActive: true, role: "user" },
  });

  const dokumentasi = await prisma.imageDokTrans.findMany({
    where: { isActive: true },
  });

  return NextResponse.json({
    session,
    users,
    transaksi,
    tickets,
    teams,
    players,
    dokumentasi,
  });
}
