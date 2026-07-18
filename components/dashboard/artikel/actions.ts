"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataArtikelById } from "./data";
import { createFileEvent, deleteFileEvent } from "@/lib/s3client/s3client";

//SCHEMA

const UploadSchema = z.object({
  gambar: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  tema: z.string().min(1),
  title: z.string().min(1),
  subTitle: z.string().min(1),
  isi: z.string().min(1),
  penulis: z.string().min(1),
});

const EditSchema = z.object({
  gambar: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  tema: z.string().min(1),
  title: z.string().min(1),
  subTitle: z.string().min(1),
  isi: z.string().min(1),
  penulis: z.string().min(1),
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

  const { gambar, tema, title, subTitle, isi, penulis } = validatedFields.data;

  let imagePath1;
  const math = Math.random().toString(32).slice(6);
  const key = math + gambar.name;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  if (gambar) {
    const file = {
      file: gambar,
      key: key,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key}`;
    imagePath1 = fileUrl;
  } else {
    imagePath1 = "";
  }

  try {
    await prisma.artikel.create({
      data: {
        gambar: imagePath1,
        keyGambar: key,
        tema,
        title,
        subTitle,
        isi,
        penulis,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect("/dashboard/artikel");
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

  const data = await getDataArtikelById(id);
  if (!data) return { message: "No Data Found" };

  const { gambar, tema, title, subTitle, isi, penulis } = validatedFields.data;

  let imagePath1;
  let key1;
  const math = Math.random().toString(32).slice(6);
  const key = math + gambar.name;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  if (!gambar || gambar.size <= 0) {
    imagePath1 = data.gambar;
    key1 = data.keyGambar;
  } else {
    const fileDel = {
      key: data.keyGambar,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: gambar,
      key: key,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key}`;
    imagePath1 = fileUrl;
    key1 = key;
  }

  try {
    await prisma.artikel.update({
      data: {
        gambar: imagePath1,
        keyGambar: key1,
        tema,
        title,
        subTitle,
        isi,
        penulis,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect("/dashboard/artikel");
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataArtikelById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDel = {
    key: data.keyGambar,
    bucket,
  };
  await deleteFileEvent(fileDel);
  try {
    await prisma.artikel.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
