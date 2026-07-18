import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { matchRef, referee } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();
  let com;
  let reg;
  let referee: referee[];
  let matchRef: matchRef[];
  if (search) {
    const region = await prisma.kategoriRegional.findUnique({
      where: { id: search },
    });
    reg = region;
    if (region) {
      const kom = await prisma.kompetisi.findUnique({
        where: { id: region.idKompetisi },
      });
      com = kom;
      const ref = await prisma.referee.findMany({
        where: { idRegional: region.id, statusVerif: "lolos" },
      });
      referee = ref;
      matchRef = await prisma.matchRef.findMany({
        where: { idRegional: region.id },
      });
    } else {
      com = {};
      referee = [];
      matchRef = [];
    }
  } else {
    com = {};
    reg = {};
    referee = [];
    matchRef = [];
  }

  return NextResponse.json({
    session,
    com,
    reg,
    referee,
    matchRef,
  });
}
