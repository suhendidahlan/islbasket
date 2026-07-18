import { NextRequest, NextResponse } from "next/server";
import { getFile, getFileEvent } from "@/lib/s3client/s3client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const key = searchParams.get("key");

  const bucket = `${process.env.FILE_BUCKET_EVENT}`;

  if (!key) {
    return NextResponse.json({ error: "Missing image key" }, { status: 400 });
  }

  try {
    const myData = {
      key,
      bucket,
    };

    const response: any = await getFileEvent(myData);

    const bytes = await response.Body.transformToByteArray();

    const blob = new Blob([bytes]);
    const headers = new Headers();

    // 3. Set headers to force the browser to download the file
    // Content-Disposition triggers the local save dialog
    return new NextResponse(blob, {
      headers: {
        "Content-Type": response.ContentType || "application/pdf",
        "Content-Disposition": `attachment; filename="${key}"`,
      },
    });
  } catch (error) {
    console.error("Error downloading from S3:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
