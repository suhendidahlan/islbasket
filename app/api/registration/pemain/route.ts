import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { deleteFileEvent } from "@/lib/s3client/s3client";

export async function POST(req: NextRequest) {
  const { metode, idUser, kodeScan, nama, email } = await req.json();
  let res;
  if (metode === "input") {
    const pmn = await prisma.pemain.findUnique({
      where: { idUser: kodeScan },
    });
    if (pmn) {
      const bucket = `${process.env.FILE_BUCKET_EVENT}`;
      const fileDelFoto = {
        key: pmn.keyFoto,
        bucket,
      };
      await deleteFileEvent(fileDelFoto);
      const fileDelKartuPelajar = {
        key: pmn.keyKartuPelajar,
        bucket,
      };
      await deleteFileEvent(fileDelKartuPelajar);
      const fileDelStatement = {
        key: pmn.keyStatement,
        bucket,
      };
      await deleteFileEvent(fileDelStatement);

      const idUserChange = Math.random().toString(32).slice(6);

      await prisma.pemain.update({
        data: {
          idUser: idUserChange,
          nama: "",
          email: "",
          tempatLahir: "",
          tanggalLahir: "",
          alamat: "",
          noTelp: "",
          noPunggung: "",
          posMain: "",
          foto: "/user.jpg",
          keyFoto: "/user.jpg",
          kartuPelajar: "/dokumen.jpg",
          keyKartuPelajar: "/dokumen.jpg",
          statement: "/dokumen.jpg",
          keyStatement: "/dokumen.jpg",
          statusVerif: "Belum Terverifikasi",
        },
        where: { id: pmn.id },
      });
      await prisma.pemain.update({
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
    const pmn = await prisma.pemain.findUnique({
      where: { id: kodeScan },
    });
    if (pmn) {
      const bucket = `${process.env.FILE_BUCKET_EVENT}`;
      const fileDelFoto = {
        key: pmn.keyFoto,
        bucket,
      };
      await deleteFileEvent(fileDelFoto);
      const fileDelKartuPelajar = {
        key: pmn.keyKartuPelajar,
        bucket,
      };
      await deleteFileEvent(fileDelKartuPelajar);
      const fileDelStatement = {
        key: pmn.keyStatement,
        bucket,
      };
      await deleteFileEvent(fileDelStatement);

      const idUserChange = Math.random().toString(32).slice(6);

      await prisma.pemain.update({
        data: {
          idUser: idUserChange,
          nama: "",
          email: "",
          tempatLahir: "",
          tanggalLahir: "",
          alamat: "",
          noTelp: "",
          noPunggung: "",
          posMain: "",
          foto: "/user.jpg",
          keyFoto: "/user.jpg",
          kartuPelajar: "/dokumen.jpg",
          keyKartuPelajar: "/dokumen.jpg",
          statement: "/dokumen.jpg",
          keyStatement: "/dokumen.jpg",
          statusVerif: "Belum Terverifikasi",
        },
        where: { id: pmn.id },
      });
      await prisma.pemain.update({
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
