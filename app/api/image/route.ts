import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pemain } from "@prisma/client";
import { getFile, getFilePrivate } from "@/lib/s3client/s3client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");

  let res;
  const bucket = `${process.env.NEO_STORAGE_BUCKET}`;
  if (query) {
    const myFile = {
      key: query,
      bucket,
    };
    const response: any = await getFilePrivate(myFile);
    const bytes = await response.Body.transformToByteArray();
    const blob = new Blob([bytes]);

    return new NextResponse(blob, {
      headers: {
        "Content-Type": response.ContentType || "image/jpeg",
        "Content-Disposition": `attachment; filename="${query}"`,
      },
    });
  }
}
