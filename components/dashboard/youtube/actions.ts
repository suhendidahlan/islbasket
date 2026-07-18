"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataYoutubeById } from "./data";

//SCHEMA

const UploadSchema = z.object({
  kategori: z.string().min(1),
  title: z.string().min(1),
  kode: z.string().min(1),
  link: z.string().min(1),
});

const EditSchema = z.object({
  kode: z.string().min(1),
  link: z.string().min(1),
});

//STORE

export const storeDataYoutube = async (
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

  const { kategori, title, kode, link } = validatedFields.data;

  try {
    await prisma.youtube.create({
      data: {
        kategori,
        title,
        kode,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/youtube/${link}`);
};

//EDIT

//Update Image

export const updateDataYoutube = async (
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

  const data = await getDataYoutubeById(id);
  if (!data) return { message: "No Data Found" };

  const { kode, link } = validatedFields.data;

  try {
    await prisma.youtube.update({
      data: {
        kode,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/youtube/${link}`);
};

//DELETE

//Delete Image

export const deleteDataYoutube = async (id: string) => {
  try {
    await prisma.youtube.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
