import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pemain } from "@prisma/client";
import { getFile, getFilePrivate } from "@/lib/s3client/s3client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");

  const res: any = [];
  const bucket = `${process.env.NEO_STORAGE_BUCKET}`;
  if (query) {
    const pmn = await prisma.pemain.findMany({
      where: { idTeam: query },
    });
    if (pmn.length > 0) {
      const imag: any[] = [];
      pmn.map(async (dt) => {
        if (dt.keyFoto !== "/user.jpg") {
          const myFile = {
            key: dt.keyFoto,
            bucket,
          };
          const response: any = await getFilePrivate(myFile);
          const bytes = await response.Body.transformToByteArray();
          const blob = new Blob([bytes]);

          imag.push(...[blob]);
        }
      });
      res.push(imag);
      console.log(imag);
    }

    return new NextResponse(res, {
      headers: {
        "Content-Type": "image/jpeg",
        "Content-Disposition": `attachment; filename="${query}"`,
      },
    });
  }
}
