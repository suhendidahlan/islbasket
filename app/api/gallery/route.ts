import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const page = parseInt(searchParams.get("page") || "1");
  const perPage = parseInt(searchParams.get("perPage") || "1");

  const start = (page - 1) * perPage;
  const total = await prisma.gambar.findMany({
    where: { kategori: "gallery" },
  });
  const result = await prisma.gambar.findMany({
    orderBy: { createdAt: "desc" },
    where: { kategori: "gallery" },
    take: perPage,
    skip: start,
  });
  const posts = result;
  const totalPosts = parseInt(total.length.toString() || "0");

  const session = await auth();

  const newsFirst = await prisma.gambar.findFirst({
    orderBy: { createdAt: "desc" },
    where: { kategori: "gallery" },
  });

  return NextResponse.json({ posts, totalPosts, session, newsFirst });
}
