import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { imageDok, pemain } from "@prisma/client";
import { auth } from "@/auth";
import { deleteFile } from "@/lib/s3client/s3client";

export async function POST(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("price") || "0";
  const { itemDelFix } = await req.json();

  const priceFix = parseInt(search);

  let res;
  try {
    itemDelFix.map(async (item: imageDok) => {
      await prisma.imageDok.update({
        data: { harga: priceFix },
        where: { id: item.id },
      });
    });
    res = "success";
  } catch (error) {
    res = "failed";
  }

  return NextResponse.json({ res });
}
