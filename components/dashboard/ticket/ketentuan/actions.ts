"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataKetentuanTiketById } from "./data";

//SCHEMA

const UploadSchema = z.object({
  kategori: z.string().min(1),
  title: z.string().min(1),
  isi: z.string().min(1),
});

const EditSchema = z.object({
  kategori: z.string().min(1),
  title: z.string().min(1),
  isi: z.string().min(1),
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

  const { title, isi, kategori } = validatedFields.data;

  try {
    await prisma.ketentuanTiket.create({
      data: {
        kategori,
        title,
        isi,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/ticket/ketentuan`);
};

//EDIT

//Update Image

export const updateData = async (
  id: string,
  prevState: unknown,
  formData: FormData
) => {
  const validatedFields = EditSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataKetentuanTiketById(id);
  if (!data) return { message: "No Data Found" };

  const { title, isi, kategori } = validatedFields.data;

  try {
    await prisma.ketentuanTiket.update({
      data: {
        kategori,
        title,
        isi,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/ticket/ketentuan`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataKetentuanTiketById(id);
  if (!data) return { message: "No data found" };

  try {
    await prisma.ketentuanTiket.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
