import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { deleteFileEvent } from "@/lib/s3client/s3client";

export async function POST(req: NextRequest) {
  const { metode, idUser, kodeScan, nama, email } = await req.json();
  let res;
  if (metode === "input") {
    const pmn = await prisma.referee.findUnique({
      where: { idUser: kodeScan },
    });
    if (pmn) {
      const bucket = `${process.env.FILE_BUCKET_EVENT}`;
      const fileDelFoto = {
        key: pmn.keyFoto,
        bucket,
      };
      await deleteFileEvent(fileDelFoto);

      const idUserNew = Math.random().toString(32).slice(6);

      await prisma.referee.update({
        data: {
          idUser: idUserNew,
          nama: "",
          email: "",
          tempatLahir: "",
          tanggalLahir: "",
          alamat: "",
          noTelp: "",
          foto: "/user.jpg",
          keyFoto: "/user.jpg",
          statusVerif: "Belum Terverifikasi",
        },
        where: { id: pmn.id },
      });
      await prisma.referee.update({
        data: {
          idUser,
          nama,
          email,
        },
        where: { id: pmn.id },
      });
      res = "success";
    } else {
      res = "no";
    }
  } else if (metode === "scan") {
    const pmn = await prisma.referee.findUnique({
      where: { id: kodeScan },
    });
    if (pmn) {
      const bucket = `${process.env.FILE_BUCKET_EVENT}`;
      const fileDelFoto = {
        key: pmn.keyFoto,
        bucket,
      };
      await deleteFileEvent(fileDelFoto);

      const idUserNew = Math.random().toString(32).slice(6);

      await prisma.referee.update({
        data: {
          idUser: idUserNew,
          nama: "",
          email: "",
          tempatLahir: "",
          tanggalLahir: "",
          alamat: "",
          noTelp: "",
          foto: "/user.jpg",
          keyFoto: "/user.jpg",
          statusVerif: "Belum Terverifikasi",
        },
        where: { id: pmn.id },
      });
      await prisma.referee.update({
        data: {
          idUser,
          nama,
          email,
        },
        where: { id: pmn.id },
      });
      res = "success";
    } else {
      res = "no";
    }
  }

  return NextResponse.json({ res });
}
