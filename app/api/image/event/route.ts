import { NextRequest, NextResponse } from "next/server";
import { getFileEvent } from "@/lib/s3client/s3client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");

  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  if (query) {
    const myFile = {
      key: query,
      bucket,
    };
    const response: any = await getFileEvent(myFile);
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
