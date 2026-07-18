import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const key = searchParams.get("key");

  const bucket = `${process.env.NEO_STORAGE_BUCKET}`;

  const myClient: any = new S3Client({
    endpoint: "https://nos.jkt-1.neo.id",
    region: "idn",
    credentials: {
      accessKeyId: "7c6da0be432ae087d0d3",
      secretAccessKey: "m2V3A+4FQFz6zM0Of9Y11haIZZgT2hgfO0vRPt8k",
    },
  });
  let res;
  if (key) {
    const command = new GetObjectCommand({
      Bucket: bucket,
      Key: key, // Define the file path/key in the bucket
    });
    // res = await getSignedUrl(myClient, command, { expiresIn: 3600 });
    const file = await getSignedUrl(myClient, command, { expiresIn: 3600 });
    res = file;
  }

  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
  };
  console.log(res);

  return NextResponse.json({ res }, { headers: corsHeaders });
}
