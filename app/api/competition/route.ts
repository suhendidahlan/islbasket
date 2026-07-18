import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const comp = await prisma.kompetisi.findMany({
    orderBy: { createdAt: "desc" },
  });
  const reg = await prisma.kategoriRegional.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ comp, reg });
}
