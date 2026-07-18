import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  let res;
  if (search) {
    const tiket = await prisma.ticket.findUnique({
      where: { id: search },
    });
    if (tiket) {
      if (tiket.isActive == true) {
        try {
          await prisma.ticket.update({
            data: {
              isActive: false,
            },
            where: { id: search },
          });
        } catch (error) {
          res = "failed";
        }
        res = "success";
      } else {
        res = "off";
      }
    } else {
      res = "no ticket";
    }
  } else {
    res = "no search";
  }

  return NextResponse.json({ res });
}
