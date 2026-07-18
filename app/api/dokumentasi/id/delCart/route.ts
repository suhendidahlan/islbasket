import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pemain } from "@prisma/client";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idUser = searchParams.get("idUser");
  const idCart = searchParams.get("idCart");

  let res;
  let myCart;
  if (idUser && idCart) {
    try {
      await prisma.cartDok.delete({
        where: { id: idCart },
      });
      res = "success";
      myCart = await prisma.cartDok.findMany({
        where: { idUser },
      });
    } catch (error) {
      res = "failed";
    }
  }

  return NextResponse.json({ res, myCart });
}
