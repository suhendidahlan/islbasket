import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { kategoriTiket, ticket } from "@prisma/client";

export const GET = async (req: NextRequest) => {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("search") || "";
  const tickets = await prisma.ticket.findMany({
    where: { id },
  });

  return NextResponse.json({ tickets });
};
