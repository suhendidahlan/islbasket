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
  let volunteer;
  if (session) {
    role = session.user.role;
    const player = await prisma.volunteer.findUnique({
      where: { idUser },
    });
    volunteer = player;
  } else {
    role = "user";
    volunteer = {};
  }

  return NextResponse.json({ session, role, user, volunteer });
}
