import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pemain } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id") || "";

  const teams = await prisma.team.findMany({
    where: { idNomorTanding: id },
    orderBy: { id: "asc" },
  });

  const noTanding = await prisma.nomorTanding.findUnique({
    where: { id },
  });

  return NextResponse.json({ teams, noTanding });
}
