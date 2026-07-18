import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pemain } from "@prisma/client";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idUser = searchParams.get("idUser") || "";
  const session = await auth();
  const user = session ? session.user : {};
  let role;
  let pemain;
  if (session) {
    role = session.user.role;
    const player = await prisma.pemainDance.findUnique({
      where: { idUser },
    });
    pemain = player;
  } else {
    role = "user";
    pemain = {};
  }

  return NextResponse.json({ session, role, user, pemain });
}
