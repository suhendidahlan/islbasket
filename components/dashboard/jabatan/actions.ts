"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataJabatanById } from "./data";
import { createFile, deleteFile } from "@/lib/s3client/s3client";

//SCHEMA

const UploadSchema = z.object({
  kategori: z.string().min(1),
  title: z.string().min(1),
});

const EditSchema = z.object({
  title: z.string().min(1),
});

//STORE

export const storeDataJabatan = async (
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

  const { kategori, title } = validatedFields.data;

  try {
    await prisma.jabatan.create({
      data: {
        kategori,
        title,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/jabatan`);
};

//EDIT

//Update Image

export const updateDataJabatan = async (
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

  const data = await getDataJabatanById(id);
  if (!data) return { message: "No Data Found" };

  const { title } = validatedFields.data;

  try {
    await prisma.jabatan.update({
      data: {
        title,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/jabatan`);
};

//DELETE

//Delete Image

export const deleteDataJabatan = async (id: string) => {
  const data = await getDataJabatanById(id);
  if (!data) return { message: "No data found" };

  try {
    await prisma.jabatan.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
