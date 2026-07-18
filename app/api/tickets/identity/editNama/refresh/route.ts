import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id");
  let ticket;
  if (id) {
    const tkt = await prisma.ticket.findMany({
      where: { idTransaksi: id },
    });
    ticket = tkt;
  }

  return NextResponse.json({ ticket });
}
