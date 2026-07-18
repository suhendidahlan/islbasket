import { getDataRegionalByIdKompetisi } from "@/components/dashboard/competition/regional/data";
import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const team = await prisma.team.findMany({});
  const logo = team.map((item) => {
    return item.logo;
  });

  return NextResponse.json({ logo });
}
