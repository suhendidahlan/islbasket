import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idPemain = searchParams.get("idPemain") || "";
  const { option } = await req.json();

  let res;
  if (idPemain) {
    if (option === "Score") {
      try {
        await prisma.scorer.delete({
          where: { id: idPemain },
        });
        await prisma.bobol.delete({
          where: { idScorer: idPemain },
        });
      } catch (error) {
        res = "error";
      }
      res = "success";
    } else if (option === "Yellow") {
      try {
        await prisma.yellowCard.delete({
          where: { id: idPemain },
        });
      } catch (error) {
        res = "error";
      }
      res = "success";
    } else if (option === "Foul") {
      try {
        await prisma.fouls.delete({
          where: { id: idPemain },
        });
      } catch (error) {
        res = "error";
      }
      res = "success";
    } else if (option === "Red") {
      try {
        await prisma.redCard.delete({
          where: { id: idPemain },
        });
      } catch (error) {
        res = "error";
      }
      res = "success";
    }
  } else {
    res = "failed";
  }

  return NextResponse.json({ res });
}
