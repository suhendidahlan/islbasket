import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id");

  let goal;
  let yellow;
  let red;

  if (id) {
    const scr = await prisma.scorer.findMany({
      where: { idPemain: id },
    });
    goal = scr;

    const yel = await prisma.yellowCard.findMany({
      where: { idPemain: id },
    });
    yellow = yel;

    const rd = await prisma.redCard.findMany({
      where: { idPemain: id },
    });
    red = rd;
  }

  return NextResponse.json({
    goal,
    yellow,
    red,
  });
}
