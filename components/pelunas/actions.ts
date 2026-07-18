"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import nodemailer from "nodemailer";

//SCHEMA

const ScanLunasRegisSchema = z.object({
  idTransaksi: z.string().min(1),
  idUser: z.string().min(1),
  kategori: z.string().min(1),
});

//STORE LUNAS REGIS

export const scanLunasRegis = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = ScanLunasRegisSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }
  const { idTransaksi, idUser, kategori } = validatedFields.data;
  let transaksi;
  if (kategori === "scan") {
    const trans = await prisma.transaksi.findUnique({
      where: { id: idTransaksi },
    });
    transaksi = trans;
  } else {
    const trans = await prisma.transaksi.findUnique({
      where: { idTransaksi: idTransaksi },
    });
    transaksi = trans;
  }
  if (!transaksi) return { message: "Data tidak ditemukan" };
  const team = await prisma.team.findUnique({
    where: { id: transaksi?.idProduk },
  });
  if (!team) return { message: "data not found" };
  const admBayar = team.admJumlah;
  let adm;
  let statusLunas;
  if (transaksi.size === "dp") {
    adm = 0.5 * admBayar;
    statusLunas = "Belum Lunas";
  } else if (transaksi.size === "full") {
    adm = admBayar;
    statusLunas = "Lunas";
  } else {
    adm = admBayar;
    statusLunas = "Lunas";
  }
  try {
    if (kategori === "scan") {
      await prisma.transaksi.update({
        where: { id: idTransaksi },
        data: {
          statusBayar: "Lunas",
          pelunas: idUser,
        },
      });
    } else {
      await prisma.transaksi.update({
        where: { idTransaksi: idTransaksi },
        data: {
          statusBayar: "Lunas",
          pelunas: idUser,
        },
      });
    }
    await prisma.team.update({
      where: { id: transaksi.idProduk },
      data: {
        statusBayar: statusLunas,
        bayarJumlah: adm,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  return { message: "success" };
};

//STORE LUNAS TIKET

export const scanLunasTiket = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = ScanLunasRegisSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }
  const { idTransaksi, idUser, kategori } = validatedFields.data;
  let transaksi;
  if (kategori === "scan") {
    const trans = await prisma.transaksi.findUnique({
      where: { id: idTransaksi },
    });
    transaksi = trans;
  } else {
    const trans = await prisma.transaksi.findUnique({
      where: { idTransaksi: idTransaksi },
    });
    transaksi = trans;
  }
  if (!transaksi) return { message: "Data tidak ditemukan" };

  try {
    if (kategori === "scan") {
      await prisma.transaksi.update({
        where: { id: idTransaksi },
        data: {
          statusBayar: "Lunas",
          pelunas: idUser,
        },
      });
    } else {
      await prisma.transaksi.update({
        where: { idTransaksi: idTransaksi },
        data: {
          statusBayar: "Lunas",
          pelunas: idUser,
        },
      });
    }
    await prisma.ticket.updateMany({
      data: {
        statusBayar: "Lunas",
        isActive: true,
        pelunas: idUser,
      },
      where: {
        idTransaksi: transaksi.id,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  // SEND MAIL

  // const pesan: string =
  //   "Silahkan klik link berikut ini, untuk mengakses tiket online anda:" +
  //   process.env.SUHE_APPAREL_URL +
  //   "/ticket/ticketing/" +
  //   transaksi.id;

  // var transporter = nodemailer.createTransport({
  //   service: process.env.NODEMAILER_SERVICE,
  //   auth: {
  //     user: process.env.NODEMAILER_USER,
  //     pass: process.env.NODEMAILER_PASSWORD,
  //   },
  // });

  // try {
  //   await transporter.sendMail({
  //     from: process.env.NODEMAILER_USER,
  //     to: transaksi.email,
  //     // envelope: {
  //     //   from: "Daemon <apparel@suheapp.com>", // used as MAIL FROM: address for SMTP
  //     //   to: email, // used as RCPT TO: address for SMTP
  //     // },
  //     subject: "SBC FUTSAL 2025 TICKET",
  //     text: "SBC FUTSAL 2025 WITH SUPPORTIVE 4.0",
  //     html: pesan,
  //   });
  // } catch (error) {
  //   return { message: "Failed to register data" };
  // }

  // revalidatePath("/");
  return { message: "success" };
};
