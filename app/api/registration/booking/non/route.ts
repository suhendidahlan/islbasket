import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();

  let noTan;
  if (search) {
    noTan = await prisma.nomorTanding.findMany({
      where: { idRegional: search },
    });
  }
  return NextResponse.json({ session, noTan });
}
