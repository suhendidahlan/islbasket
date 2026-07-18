import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const { idPer, catKill } = await req.json();

  let res;
  if (idPer) {
    if (catKill === "on") {
      try {
        await prisma.pertandingan.update({
          data: {
            tiketIsActive: true,
          },
          where: { id: idPer },
        });
      } catch (error) {
        res = "failed";
      }
      res = "success";
    } else {
      try {
        await prisma.pertandingan.update({
          data: {
            tiketIsActive: false,
          },
          where: { id: idPer },
        });
      } catch (error) {
        res = "failed";
      }
      res = "success";
    }
  }

  return NextResponse.json({
    res,
  });
}
