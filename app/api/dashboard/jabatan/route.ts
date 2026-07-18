import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  const session = await auth();
  const title = await prisma.jabatan.findMany();
  const jabatan = title.filter((obj, i, arr) => {
    return arr.findIndex((dt) => dt.kategori === obj.kategori) === i;
  });

  return NextResponse.json({
    jabatan,
    title,
  });
}
