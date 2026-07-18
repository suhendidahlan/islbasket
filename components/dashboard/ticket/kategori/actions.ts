"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataPertandinganById } from "../../matches/game/data";
import { getDataKategoriTiketById } from "./data";

//SCHEMA

const UploadSchema = z.object({
  idPertandingan: z.string().min(1),
  idVenueTiket: z.string().min(1),
  title: z.string().min(1),
  harga: z.coerce.number(),
  seatCat: z.string().min(1),
  warnaBg: z.string().min(1),
  textColor: z.string().min(1),
  grid: z.string().min(1),
  gridLaptop: z.string().min(1),
  overflow: z.string().min(1),
  isPajak: z.string().min(1),
});

const EditSchema = z.object({
  idPertandingan: z.string().min(1),
  title: z.string().min(1),
  harga: z.coerce.number(),
  warnaBg: z.string().min(1),
  textColor: z.string().min(1),
  grid: z.string().min(1),
  gridLaptop: z.string().min(1),
});

//STORE

export const storeData = async (prevState: unknown, formData: FormData) => {
  const validatedFields = UploadSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const {
    idPertandingan,
    idVenueTiket,
    title,
    harga,
    seatCat,
    warnaBg,
    textColor,
    grid,
    gridLaptop,
    overflow,
    isPajak,
  } = validatedFields.data;
  const prt = await getDataPertandinganById(idPertandingan);
  if (!prt) return { message: "Failed to create data" };

  let pajak;
  if (isPajak === "yes") {
    pajak = true;
  } else {
    pajak = false;
  }

  try {
    await prisma.kategoriTiket.create({
      data: {
        idKompetisi: prt?.idKompetisi,
        idRegional: prt.idRegional,
        idNomorTanding: prt.idNomorTanding,
        idHari: prt.idHari,
        idBabak: prt.idBabak,
        idPertandingan,
        idVenueTiket,
        title,
        harga,
        seatCat,
        warnaBg,
        textColor,
        grid,
        gridLaptop,
        overflow,
        isPajak: pajak,
      },
    });
  } catch (error) {
    return { message: "failed" };
  }
  return { message: "success" };
};

//EDIT

//Update Image

export const updateData = async (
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

  const data = await getDataKategoriTiketById(id);
  if (!data) return { message: "No Data Found" };

  const { idPertandingan, title, harga, warnaBg, textColor, grid, gridLaptop } =
    validatedFields.data;

  try {
    await prisma.kategoriTiket.update({
      data: {
        title,
        harga,
        warnaBg,
        textColor,
        grid,
        gridLaptop,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/ticket/kategori/${idPertandingan}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataKategoriTiketById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.kategoriTiket.delete({
      where: { id },
    });
    await prisma.nomorSeat.deleteMany({
      where: { idKategoriTiket: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
