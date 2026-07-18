"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataTeamById } from "@/components/dashboard/teams/data";

//SCHEMA

const UploadSchema = z.object({
  idUser: z.string().min(1),
  metodeBayar: z.string().min(1),
  nama: z.string().min(1),
  email: z.string().min(1),
  noTelp: z.string().min(1),
  idTeam: z.string().min(1),
  nomorTanding: z.string().min(1),
  jenisBayar: z.string().min(1),
  harga: z.coerce.number(),
  pajak: z.coerce.number(),
  disc: z.coerce.number(),
});

const EditSchema = z.object({
  namaTim: z.string().min(1),
  alamat: z.string().min(1),
  julukan: z.string().min(1),
  namaSuporter: z.string().min(1),
});

//STORE

export const storeDataTransaksiTeam = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = UploadSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const {
    idUser,
    metodeBayar,
    nama,
    email,
    noTelp,
    idTeam,
    nomorTanding,
    jenisBayar,
    harga,
    pajak,
    disc,
  } = validatedFields.data;

  const expTrans = await prisma.transaksi.findMany({
    where: { idProduk: idTeam, statusBayar: "Menunggu Pembayaran" },
  });

  const idTransaksi = Math.random().toString(32).slice(6);
  const team = await getDataTeamById(idTeam);
  const total = harga + pajak - disc;

  if (expTrans.length > 0) {
    await prisma.transaksi.deleteMany({
      where: { idProduk: idTeam, statusBayar: "Menunggu Pembayaran" },
    });
    const save = await prisma.transaksi.create({
      data: {
        idTransaksi,
        idUser,
        jenisProduk: "registrasi",
        metodeBayar,
        nama,
        email,
        noTelp,
        idProduk: idTeam,
        namaProduk: `Registrasi Team : ${team?.namaSekolah} (${nomorTanding})`,
        harga,
        pajak,
        disc,
        total,
        size: jenisBayar,
        qty: 0,
        berat: 0,
        ongkir: 0,
        statusBayar: "Menunggu Pembayaran",
        pelunas: "belum",
      },
    });
    revalidatePath("/");
    redirect(`/transaksi/registrasi/payment/${save.id}`);
  } else {
    const save = await prisma.transaksi.create({
      data: {
        idTransaksi,
        idUser,
        jenisProduk: "registrasi",
        metodeBayar,
        nama,
        email,
        noTelp,
        idProduk: idTeam,
        namaProduk: `Registrasi Team : ${team?.namaSekolah} (${nomorTanding})`,
        harga,
        pajak,
        disc,
        total,
        size: jenisBayar,
        qty: 0,
        berat: 0,
        ongkir: 0,
        statusBayar: "Menunggu Pembayaran",
        pelunas: "belum",
      },
    });
    revalidatePath("/");
    redirect(`/transaksi/registrasi/payment/${save.id}`);
  }
};

//EDIT

//Update Image

export const updateDataRegis = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataTeamById(id);
  if (!data) return { message: "No Data Found" };

  const {} = validatedFields.data;
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataTeamById(id);
  if (!data) return { message: "No data found" };
  await del(data.logo);
  await del(data.suratPengantar);
  await del(data.suratIjin);
  await del(data.jersey);

  try {
    await prisma.team.delete({
      where: { id },
    });
    await prisma.pemain.deleteMany({
      where: { idTeam: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
