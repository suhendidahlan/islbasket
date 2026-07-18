"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataSeatById } from "@/components/dashboard/ticket/seat/data";
import { rupiah } from "@/components/pageComponent/intl/intl";

//SCHEMA

const EditSchemaTransaksi = z.object({
  nama: z.string().min(1, "Nama anda belum diisi"),
  email: z.string().min(1, "Email anda belum diisi"),
  noTelp: z.string().min(1, "Nomor Telpon anda belum diisi"),
  metodeBayar: z.string().min(1, "Anda Belum Memilih Metode Bayar."),
  pajak: z.coerce.number(),
  disc: z.coerce.number(),
  total: z.coerce.number(),
});

// UPDATE TRANSAKSI

export const updateDataTransaksi = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditSchemaTransaksi.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await prisma.transaksi.findUnique({
    where: { id },
  });
  if (!data) return { message: "No Data Found" };

  const { nama, email, noTelp, metodeBayar, pajak, disc, total } =
    validatedFields.data;

  try {
    await prisma.transaksi.update({
      data: {
        nama,
        email,
        noTelp,
        metodeBayar,
        statusBayar: "Menunggu Pembayaran",
        pajak,
        disc,
        total,
      },
      where: { id },
    });
    await prisma.imageDokTrans.updateMany({
      data: {
        email,
      },
      where: { idTransaksi: id },
    });
    await prisma.itemsTokenDisc.updateMany({
      data: { isActive: false },
      where: { booked: data.idUser },
    });
    await prisma.cartDok.deleteMany({
      where: { idUser: data.idUser, isActive: false },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }

  revalidatePath("/");
  redirect(`/transaksi/dokumentasi/payment/${id}`);
};

export const updateDataTransaksiFree = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditSchemaTransaksi.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await prisma.transaksi.findUnique({
    where: { id },
  });
  if (!data) return { message: "No Data Found" };

  const { nama, email, noTelp, metodeBayar, pajak, disc, total } =
    validatedFields.data;

  try {
    await prisma.transaksi.update({
      data: {
        nama,
        email,
        noTelp,
        metodeBayar,
        statusBayar: "Lunas",
        pajak,
        disc,
        total,
        pelunas: "kupon diskon",
      },
      where: { id },
    });
    await prisma.imageDokTrans.updateMany({
      data: {
        email,
        isActive: true,
      },
      where: { idTransaksi: id },
    });
    await prisma.itemsTokenDisc.updateMany({
      data: { isActive: false },
      where: { booked: data.idUser },
    });
    await prisma.cartDok.deleteMany({
      where: { idUser: data.idUser, isActive: false },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }

  revalidatePath("/");
  redirect(`/transaksi/dokumentasi/payment/${id}`);
};

//DELETE

//Delete Image

export const deleteDataTransaksiDok = async (id: string) => {
  try {
    await prisma.transaksi.delete({
      where: { id },
    });
    await prisma.imageDokTrans.deleteMany({
      where: { idTransaksi: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
  redirect(`/`);
};
