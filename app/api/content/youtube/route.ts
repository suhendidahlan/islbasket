import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const GET = async (req: NextRequest) => {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id") || "";
  const youtube = await prisma.youtube.findUnique({
    where: { id },
  });

  return NextResponse.json({ youtube });
};
