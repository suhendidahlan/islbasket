import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idPrt = searchParams.get("idPrtKill");
  let res;
  if (idPrt) {
    try {
      await prisma.ticket.updateMany({
        data: { isActive: false },
        where: { idPertandingan: idPrt },
      });
    } catch (error) {
      res = "failed";
    }
    res = "success";
  }

  return NextResponse.json({
    res,
  });
}
