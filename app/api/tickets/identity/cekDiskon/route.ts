import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const token = searchParams.get("token") || "";
  let diskon;
  if (token) {
    const dis = await prisma.tokenDiskon.findUnique({
      where: { token },
    });
    if (dis) {
      diskon = dis;
    } else {
      diskon = {};
    }
  } else {
    diskon = {};
  }

  return NextResponse.json({ diskon });
}
