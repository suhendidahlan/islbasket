import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { getDataYoutubeTicket } from "@/components/dashboard/youtube/data";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idTrans = searchParams.get("idTrans");
  const search = searchParams.get("search");

  let res;
  if (idTrans) {
    const trans = await prisma.transaksi.findUnique({
      where: { id: idTrans },
    });
    if (trans) {
      if (trans.idUser === search) {
        res = "success";
      } else {
        res = "failed";
      }
    } else {
      res = "no trans";
    }
  }
  return NextResponse.json({
    res,
  });
}
