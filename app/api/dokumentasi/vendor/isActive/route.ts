import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { imageDok, pemain } from "@prisma/client";
import { auth } from "@/auth";
import { deleteFile } from "@/lib/s3client/s3client";

export async function POST(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("isActive");
  const { itemDelFix } = await req.json();

  let res;
  if (search) {
    const active = search === "yes" ? true : false;
    try {
      itemDelFix.map(async (item: imageDok) => {
        await prisma.imageDok.update({
          data: { isActive: active },
          where: { id: item.id },
        });
      });
      res = "success";
    } catch (error) {
      res = "failed";
    }
  }

  return NextResponse.json({ res });
}
