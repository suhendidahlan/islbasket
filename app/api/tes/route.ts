import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pemain } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  console.log(query);

  if (query) {
    const data = await prisma.pemain.findMany({
      orderBy: { createdAt: "desc" },
    });
    const list = data.filter((item) => {
      item.nama?.toLowerCase().toString().includes(query.toLowerCase());
    });
    const player = list;
    return NextResponse.json({ player });
  } else {
    const player = await prisma.pemain.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ player });
  }
}
