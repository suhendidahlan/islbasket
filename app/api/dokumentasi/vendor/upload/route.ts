import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { createFileDokPrivate } from "@/lib/s3client/s3client";

export async function POST(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idKompetisi = searchParams.get("idKompetisi");
  const idRegional = searchParams.get("idRegional");
  const idNomorTanding = searchParams.get("idNomorTanding");
  const idBabak = searchParams.get("idBabak");
  const idHari = searchParams.get("idHari");
  const idPertandingan = searchParams.get("idPertandingan");
  const idVendor = searchParams.get("idVendor");
  const idPemain = searchParams.get("idPemain");
  const formData = await req.formData();
  const file = formData.get("file") as File;

  let res;
  let itemUpload;
  if (
    idKompetisi &&
    idRegional &&
    idNomorTanding &&
    idBabak &&
    idHari &&
    idPertandingan &&
    idVendor &&
    idPemain &&
    file
  ) {
    try {
      let imagePath1;
      const mathImage = Math.random().toString(32).slice(6);
      const keyImage = mathImage + file.name;
      const bucket = `${process.env.FILE_BUCKET_DOK}`;
      const url = `${process.env.FILE_ENDPOINT_DOK}`;
      if (file) {
        const myFile = {
          file: file,
          key: keyImage,
          bucket,
        };
        await createFileDokPrivate(myFile);
        const fileUrl = `${url}/${bucket}/${keyImage}`;
        imagePath1 = fileUrl;
      } else {
        imagePath1 = "";
      }
      const image = await prisma.imageDok.create({
        data: {
          idKompetisi,
          idRegional,
          idNomorTanding,
          idBabak,
          idHari,
          idPertandingan,
          idVendor,
          idPemain,
          gambar: imagePath1,
          keyGambar: keyImage,
          harga: 0,
          isActive: false,
        },
      });
      res = "success";
      itemUpload = image.id;
    } catch (error) {
      res = "failed";
    }
  } else {
    res = "failed";
  }

  return NextResponse.json({ res, itemUpload });
}
