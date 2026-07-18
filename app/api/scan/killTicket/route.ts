import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  let res;
  if (query) {
    const tiket = await prisma.ticket.findUnique({
      where: { id: query },
    });
    if (tiket) {
      if (tiket.isActive == true) {
        try {
          await prisma.ticket.update({
            data: {
              isActive: false,
            },
            where: {
              id: query,
            },
          });
          res = "success";
        } catch (error) {
          res = "failed";
        }
      } else {
        res = "off";
      }
    } else {
      res = "no ticket";
    }
  }

  return NextResponse.json({ res });
}
