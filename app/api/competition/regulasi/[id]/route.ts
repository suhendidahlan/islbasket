import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();
  let regulasi;
  if (search) {
    const reg = await prisma.dokumen.findUnique({
      where: { id: search },
    });
    regulasi = reg;
  }

  return NextResponse.json({ regulasi, session });
}
