import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();

  let comp;
  let infoReg;
  if (search) {
    const kom = await prisma.kompetisi.findUnique({
      where: { id: search },
    });
    comp = kom;
    const reg = await prisma.infoRegis.findMany({
      where: { kategori: "poster" },
    });
    infoReg = reg;
  }
  return NextResponse.json({ session, comp, infoReg });
}
