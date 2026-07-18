"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataBabakSupById } from "./data";
import {
  getDataNilaiSupByIdBabak,
  getDataPemainSupByIdBabak,
} from "../../team/data";
import { nilaiSup, pemainSup } from "@prisma/client";
import {
  createFile,
  createFileEvent,
  deleteFile,
  deleteFileEvent,
} from "@/lib/s3client/s3client";

//SCHEMA

const UploadSchema = z.object({
  idKompetisi: z.string().min(1),
  title: z.string().min(1),
  tanggal: z.string().min(1),
  poster: z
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
  idKompetisi: z.string().min(1),
  title: z.string().min(1),
  tanggal: z.string().min(1),
  isActivePoster: z.string().min(1),
  isVote: z.string().min(1),
  poster: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    }),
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

  const { idKompetisi, title, tanggal, poster } = validatedFields.data;
  let imagePath1;
  const math = Math.random().toString(32).slice(6);
  const key = math + poster.name;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  if (poster) {
    const file = {
      file: poster,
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
    await prisma.babakSup.create({
      data: {
        idKompetisi,
        poster: imagePath1,
        keyPoster: key,
        title,
        tanggal,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/supporter/competition/babak/${idKompetisi}`);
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

  const data = await getDataBabakSupById(id);
  if (!data) return { message: "No Data Found" };

  const { idKompetisi, title, tanggal, poster, isActivePoster, isVote } =
    validatedFields.data;
  let imagePath1;
  let keyPoster;
  const math = Math.random().toString(32).slice(6);
  const key = math + poster.name;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  if (!poster || poster.size <= 0) {
    imagePath1 = data.poster;
    keyPoster = data.keyPoster;
  } else {
    const fileDel = {
      key: data.keyPoster,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: poster,
      key: key,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key}`;
    imagePath1 = fileUrl;
    keyPoster = key;
  }

  let vote;
  if (isVote === "on") {
    vote = true;
  } else if (isVote === "off") {
    vote = false;
  } else {
    vote = data.isVote;
  }

  try {
    await prisma.babakSup.update({
      data: {
        title,
        tanggal,
        poster: imagePath1,
        keyPoster,
        isActivePoster,
        isVote: vote,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/supporter/competition/babak/${idKompetisi}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataBabakSupById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDel = {
    key: data.keyPoster,
    bucket,
  };
  await deleteFileEvent(fileDel);

  const nilai = await getDataNilaiSupByIdBabak(id);
  if (!nilai) return { message: "No data found" };
  nilai.map(async (item: nilaiSup) => {
    const fileDelLogo = {
      key: item.keyLogo,
      bucket,
    };
    await deleteFileEvent(fileDelLogo);
    const fileDelGambar = {
      key: item.keyGambar,
      bucket,
    };
    await deleteFileEvent(fileDelGambar);
  });

  const pemain = await getDataPemainSupByIdBabak(id);
  if (!pemain) return { message: "No data found" };
  pemain.map(async (item: pemainSup) => {
    const fileDelFoto = {
      key: item.keyFoto,
      bucket,
    };
    await deleteFileEvent(fileDelFoto);
  });

  try {
    await prisma.babakSup.delete({
      where: { id },
    });
    await prisma.nilaiSup.deleteMany({
      where: { idBabak: id },
    });
    await prisma.pemainSup.deleteMany({
      where: { idBabak: id },
    });
    await prisma.kVote.deleteMany({
      where: { idBabak: id },
    });
    await prisma.pVote.deleteMany({
      where: { idBabak: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
