import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("search");
  const session = await auth();
  let artikel;
  if (id) {
    const art = await prisma.artikel.findUnique({
      where: { id },
    });
    artikel = art;
  } else {
    artikel = {};
  }

  return NextResponse.json({ artikel, session });
}
