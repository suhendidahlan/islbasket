import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id") || "";
  const { nama, noTelp } = await req.json();

  let res;
  if (id) {
    try {
      await prisma.ticket.update({
        data: { nama, noTelp },
        where: { id },
      });
      res = "success";
    } catch (error) {
      res = "failed";
    }
  }

  return NextResponse.json({ res });
}
