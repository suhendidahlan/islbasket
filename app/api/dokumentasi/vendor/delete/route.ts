import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { imageDok, pemain } from "@prisma/client";
import { auth } from "@/auth";
import { deleteFile, deleteFileDok } from "@/lib/s3client/s3client";

export async function POST(req: NextRequest) {
  const { itemDelFix } = await req.json();

  let res;
  try {
    itemDelFix.map(async (item: imageDok) => {
      const bucket = `${process.env.FILE_BUCKET_DOK}`;
      const fileDelLogo = {
        key: item.keyGambar,
        bucket,
      };
      await deleteFileDok(fileDelLogo);
      await prisma.imageDok.delete({
        where: { id: item.id },
      });
      await prisma.cartDok.deleteMany({
        where: { idImage: item.id },
      });
      await prisma.imageDokTrans.deleteMany({
        where: { idImage: item.id },
      });
    });
    res = "success";
  } catch (error) {
    res = "failed";
  }

  return NextResponse.json({ res });
}
