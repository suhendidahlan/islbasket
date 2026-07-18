import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");

  if (query) {
    const data = await prisma.ticket.findUnique({
      where: { id: query },
    });
    return NextResponse.json({ data });
  } else {
    return NextResponse.json({});
  }
}
