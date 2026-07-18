import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idTransaksi = searchParams.get("idTransaksi") || "";
  const session = await auth();
  const user = session ? session.user : {};
  let role;
  let transaksi;
  let ticket;
  if (session) {
    role = session.user.role;
    const trans = await prisma.transaksi.findUnique({
      where: { id: idTransaksi },
    });
    transaksi = trans;
    const ticketing = await prisma.ticket.findMany({
      where: { idTransaksi },
    });
    ticket = ticketing;
  } else {
    role = "user";
    transaksi = {};
  }

  return NextResponse.json({ session, role, user, transaksi, ticket });
}
