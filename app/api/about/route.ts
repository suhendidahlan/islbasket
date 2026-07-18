import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const about = await prisma.aboutus.findMany({
    orderBy: { createdAt: "asc" },
  });
  const office = await prisma.boardCommittee.findMany();
  const exoff = office.filter((dt) => dt.kategori === "pt");
  const crew = office.filter((dt) => dt.kategori === "panitia");
  const vol = office.filter((dt) => dt.kategori === "volunteer");
  const session = await auth();

  return NextResponse.json({ about, exoff, crew, vol, session });
}
