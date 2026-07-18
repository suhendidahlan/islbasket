import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { deleteFileEvent } from "@/lib/s3client/s3client";

export async function POST(req: NextRequest) {
  const { metode, idUser, kodeScan, nama, email } = await req.json();
  let res;
  if (metode === "input") {
    const pmn = await prisma.volunteer.findUnique({
      where: { idUser: kodeScan },
    });
    if (pmn) {
      const bucket = `${process.env.FILE_BUCKET_EVENT}`;
      const fileDelFoto = {
        key: pmn.keyFoto,
        bucket,
      };
      await deleteFileEvent(fileDelFoto);

      const idUserChange = Math.random().toString(32).slice(6);

      await prisma.volunteer.update({
        data: {
          idUser: idUserChange,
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
      await prisma.volunteer.update({
        where: { id: pmn.id },
        data: {
          nama,
          idUser,
          email,
        },
      });
      res = "success";
    } else {
      res = "no";
    }
  } else if (metode === "scan") {
    const pmn = await prisma.volunteer.findUnique({
      where: { id: kodeScan },
    });
    if (pmn) {
      const bucket = `${process.env.FILE_BUCKET_EVENT}`;
      const fileDelFoto = {
        key: pmn.keyFoto,
        bucket,
      };
      await deleteFileEvent(fileDelFoto);

      const idUserChange = Math.random().toString(32).slice(6);

      await prisma.volunteer.update({
        data: {
          idUser: idUserChange,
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
      await prisma.volunteer.update({
        where: { id: pmn.id },
        data: {
          nama,
          idUser,
          email,
        },
      });
      res = "success";
    } else {
      res = "no";
    }
  }

  return NextResponse.json({ res });
}
