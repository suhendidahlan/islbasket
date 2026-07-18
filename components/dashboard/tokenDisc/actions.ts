"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createFile, deleteFile } from "@/lib/s3client/s3client";
import { getDataTokenDiscById } from "./data";

//SCHEMA

const UploadSchema = z.object({
  kategori: z.string().min(1),
  jumlah: z.coerce.number(),
  items: z.coerce.number(),
  forProduct: z.string().min(1),
});

const EditSchema = z.object({
  title: z.string().min(1),
  isActive: z.string().min(1),
});

//STORE

export const storeDataTokenDisc = async (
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

  const { kategori, jumlah, items, forProduct } = validatedFields.data;

  const token = Math.random().toString(32).slice(6);

  try {
    const tokenId = await prisma.tokenDisc.create({
      data: {
        token,
        kategori,
        jumlah,
        forProduct,
      },
    });
    const itemsToken = Array.from({ length: items }).map((item, no) => ({
      idToken: tokenId.id,
    }));
    await prisma.itemsTokenDisc.createMany({
      data: itemsToken,
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect("/dashboard/tokenDisc");
};

//DELETE

//Delete Image

export const deleteDataTokenDisc = async (id: string) => {
  const data = await getDataTokenDiscById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.itemsTokenDisc.deleteMany({
      where: { idToken: id },
    });
    await prisma.tokenDisc.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
