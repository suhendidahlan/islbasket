import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3: any = new S3Client({
  endpoint: "https://nos.jkt-1.neo.id",
  region: "idn",
  credentials: {
    accessKeyId: "7c6da0be432ae087d0d3",
    secretAccessKey: "m2V3A+4FQFz6zM0Of9Y11haIZZgT2hgfO0vRPt8k",
  },
});

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const key = searchParams.get("key");

  const bucket = `${process.env.NEO_STORAGE_BUCKET}`;

  if (!key) {
    return NextResponse.json({ error: "Missing image key" }, { status: 400 });
  }

  try {
    const command = new GetObjectCommand({
      Bucket: bucket,
      Key: key,
    });

    const response = await s3.send(command);

    const bytes = await response.Body.transformToByteArray();

    const blob = new Blob([bytes]);
    const headers = new Headers();

    // 3. Set headers to force the browser to download the file
    // Content-Disposition triggers the local save dialog
    return new NextResponse(blob, {
      headers: {
        "Content-Type": response.ContentType || "image/jpeg",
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
