"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataKnockOutById } from "./data";

//SCHEMA

const UploadSchema = z.object({
  idKompetisi: z.string().min(1),
  idRegional: z.string().min(1),
  idNomorTanding: z.string().min(1),
  idBabak: z.string().min(1),
  title: z.string().min(1),
});

const EditSchema = z.object({
  idKompetisi: z.string().min(1),
  idRegional: z.string().min(1),
  idNomorTanding: z.string().min(1),
  idBabak: z.string().min(1),
  title: z.string().min(1),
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

  const { idKompetisi, idRegional, idNomorTanding, idBabak, title } =
    validatedFields.data;
  try {
    await prisma.knockOut.create({
      data: {
        idKompetisi,
        idRegional,
        idNomorTanding,
        idBabak,
        title,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/competition/knockOut/${idBabak}`);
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

  const data = await getDataKnockOutById(id);
  if (!data) return { message: "No Data Found" };

  const { idKompetisi, idRegional, idNomorTanding, idBabak, title } =
    validatedFields.data;
  try {
    await prisma.knockOut.update({
      data: {
        idKompetisi,
        idRegional,
        idNomorTanding,
        idBabak,
        title,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/competition/knockOut/${idBabak}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataKnockOutById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.knockOut.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
