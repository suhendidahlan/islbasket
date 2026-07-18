import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  console.log(query);
  let days;
  if (query) {
    const hari = await prisma.hariKe.findMany({
      where: { idRegional: query },
    });
    days = hari;
  }
  return NextResponse.json({ days });
}
