import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;

  const products = await prisma.pertandingan.findMany({});

  return NextResponse.json({
    products,
  });
}
