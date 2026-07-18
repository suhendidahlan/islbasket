"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataPertandinganById } from "../../matches/game/data";
import { getDataVenueTiketById } from "./data";
import {
  createFile,
  createFileEvent,
  deleteFile,
  deleteFileEvent,
} from "@/lib/s3client/s3client";

//SCHEMA

const UploadSchema = z.object({
  idKompetisi: z.string().min(1),
  idRegional: z.string().min(1),
  idVenue: z.string().min(1),
  title: z.string().min(1),
  keterangan: z.string().min(1),
  gambar: z
    .any()
    .refine((file) => file.size > 0, { message: "Image is required!" })
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    }),
});

const EditSchema = z.object({
  title: z.string().min(1),
  keterangan: z.string().min(1),
  gambar: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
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

  const { idKompetisi, idRegional, idVenue, title, keterangan, gambar } =
    validatedFields.data;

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
    await prisma.venueTiket.create({
      data: {
        idKompetisi,
        idRegional,
        idVenue,
        title,
        keterangan,
        gambar: imagePath1,
        keyGambar: key,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/ticket/venue/${idVenue}`);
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

  const data = await getDataVenueTiketById(id);
  if (!data) return { message: "No Data Found" };

  const { title, keterangan, gambar } = validatedFields.data;

  let imagePath1;
  let keyGambar;
  const math = Math.random().toString(32).slice(6);
  const key = math + gambar.name;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  if (!gambar || gambar.size <= 0) {
    imagePath1 = data.gambar;
    keyGambar = data.keyGambar;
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
    keyGambar = key;
  }

  try {
    await prisma.venueTiket.update({
      data: {
        title,
        keterangan,
        gambar: imagePath1,
        keyGambar,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/ticket/venue/${data.idVenue}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataVenueTiketById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDel = {
    key: data.keyGambar,
    bucket,
  };
  await deleteFileEvent(fileDel);
  try {
    await prisma.venueTiket.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
