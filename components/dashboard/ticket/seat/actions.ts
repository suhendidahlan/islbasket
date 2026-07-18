"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataPertandinganById } from "../../matches/game/data";
import { getDataKategoriTiketById } from "../kategori/data";
import { getDataSeatById } from "./data";

//SCHEMA

const UploadSchema = z.object({
  idKategoriTiket: z.string().min(1),
  title: z.string().min(1),
  jumlah: z.coerce.number(),
});

//STORE

export const storeData = async (prevState: unknown, formData: FormData) => {
  const validatedFields = UploadSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idKategoriTiket, title, jumlah } = validatedFields.data;
  const cat = await getDataKategoriTiketById(idKategoriTiket);
  if (!cat) return { message: "Failed to create data" };

  const seat = Array.from({ length: jumlah }).map((item, no) => ({
    idKompetisi: cat?.idKompetisi,
    idRegional: cat.idRegional,
    idNomorTanding: cat.idNomorTanding,
    idHari: cat.idHari,
    idBabak: cat.idBabak,
    idPertandingan: cat.idPertandingan,
    idKategoriTiket,
    title: title + " - " + (no + 1),
  }));

  try {
    await prisma.nomorSeat.createMany({
      data: seat,
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
};

export const storeDataNonSeat = async (
  prevState: unknown,
  formData: FormData
) => {
  const validatedFields = UploadSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idKategoriTiket, title, jumlah } = validatedFields.data;
  const cat = await getDataKategoriTiketById(idKategoriTiket);
  if (!cat) return { message: "Failed to create data" };

  try {
    await prisma.nomorSeat.create({
      data: {
        idKompetisi: cat?.idKompetisi,
        idRegional: cat.idRegional,
        idNomorTanding: cat.idNomorTanding,
        idHari: cat.idHari,
        idBabak: cat.idBabak,
        idPertandingan: cat.idPertandingan,
        idKategoriTiket,
        title,
        jmlNonSeatJual: jumlah,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataSeatById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.nomorSeat.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
