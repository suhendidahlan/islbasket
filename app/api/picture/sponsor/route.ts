import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search") || "";

  const log = async (id: string) => {
    const result = await prisma.gambar.findMany({
      where: { kategori: "sponsor", title: id },
    });
    return result;
  };

  const title = await log("title");
  const sponsorA = await log("sponsorA");
  const sponsorB = await log("sponsorB");
  const sponsorC = await log("sponsorC");
  const supportedA = await log("supportedA");
  const supportedB = await log("supportedB");
  const supportedC = await log("supportedC");

  return NextResponse.json({
    title,
    sponsorA,
    sponsorB,
    sponsorC,
    supportedA,
    supportedB,
    supportedC,
  });
}
