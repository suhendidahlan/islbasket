"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataInfoRegisById } from "./data";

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

  const { kategori, title, isi } = validatedFields.data;

  try {
    await prisma.infoRegis.create({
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
  redirect(`/dashboard/infoRegis`);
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

  const data = await getDataInfoRegisById(id);
  if (!data) return { message: "No Data Found" };

  const { kategori, title, isi } = validatedFields.data;

  try {
    await prisma.infoRegis.update({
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
  redirect(`/dashboard/infoRegis`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataInfoRegisById(id);
  if (!data) return { message: "No data found" };

  try {
    await prisma.infoRegis.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
