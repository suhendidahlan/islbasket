"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataKompetisiSupById } from "./data";
import {
  getDataNilaiSupByIdKompetisi,
  getDataPemainSupByIdKompetisi,
} from "../team/data";
import { nilaiSup, pemainSup } from "@prisma/client";
import { createFileEvent, deleteFileEvent } from "@/lib/s3client/s3client";

//SCHEMA

const UploadSchema = z.object({
  logo: z
    .any()
    .refine((file) => file.size > 0, { message: "Image is required!" })
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    }),
  title: z.string().min(1),
  mainComp: z.string().min(1),
  regional: z.string().min(1),
  venue: z.string().min(1),
  subTitle: z.string().min(1),
  deskripsi: z.string().min(1),
});

const EditSchema = z.object({
  logo: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    }),
  title: z.string().min(1),
  mainComp: z.string().min(1),
  regional: z.string().min(1),
  venue: z.string().min(1),
  subTitle: z.string().min(1),
  deskripsi: z.string().min(1),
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

  const { logo, title, mainComp, regional, venue, subTitle, deskripsi } =
    validatedFields.data;
  let imagePath1;
  const math = Math.random().toString(32).slice(6);
  const key = logo.name + math;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  if (logo) {
    const file = {
      file: logo,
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
    await prisma.kompetisiSup.create({
      data: {
        logo: imagePath1,
        keyLogo: key,
        title,
        mainComp,
        regional,
        venue,
        subTitle,
        deskripsi,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect("/dashboard/supporter/competition");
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

  const data = await getDataKompetisiSupById(id);
  if (!data) return { message: "No Data Found" };

  const { logo, title, mainComp, regional, venue, subTitle, deskripsi } =
    validatedFields.data;
  let imagePath1;
  let keyLogo;
  const math = Math.random().toString(32).slice(6);
  const key = logo.name + math;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  if (!logo || logo.size <= 0) {
    imagePath1 = data.logo;
    keyLogo = data.keyLogo;
  } else {
    const fileDel = {
      key: data.keyLogo,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: logo,
      key: key,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key}`;
    imagePath1 = fileUrl;
    keyLogo = key;
  }

  try {
    await prisma.kompetisiSup.update({
      data: {
        logo: imagePath1,
        keyLogo,
        title,
        mainComp,
        regional,
        venue,
        subTitle,
        deskripsi,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect("/dashboard/supporter/competition");
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataKompetisiSupById(id);
  if (!data) return { message: "No data found" };

  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDel = {
    key: data.keyLogo,
    bucket,
  };
  await deleteFileEvent(fileDel);

  const nilai = await getDataNilaiSupByIdKompetisi(id);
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

  const pemain = await getDataPemainSupByIdKompetisi(id);
  if (!pemain) return { message: "No data found" };
  pemain.map(async (item: pemainSup) => {
    const fileDelFoto = {
      key: item.keyFoto,
      bucket,
    };
    await deleteFileEvent(fileDelFoto);
  });

  try {
    await prisma.kompetisiSup.delete({
      where: { id },
    });
    await prisma.babakSup.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.nilaiSup.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.pemainSup.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.kVote.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.pVote.deleteMany({
      where: { idKompetisi: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
