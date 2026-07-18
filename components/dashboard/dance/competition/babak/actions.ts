"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { pemainDance, teamDance } from "@prisma/client";
import { createFileEvent, deleteFileEvent } from "@/lib/s3client/s3client";
import { getDataBabakDanceById } from "./data";
import {
  getDataPemainDanceByIdBabak,
  getDataTeamDanceByIdBabak,
} from "../../team/data";

//SCHEMA

const UploadSchema = z.object({
  idKompetisi: z.string().min(1),
  title: z.string().min(1),
  tanggal: z.string().min(1),
  logo: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    }),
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
  tanggal: z.string().min(1),
  isActive: z.string().min(1),
  isVote: z.string().min(1),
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

  const { idKompetisi, title, tanggal, logo } = validatedFields.data;

  let imagePath1;
  const math = Math.random().toString(32).slice(6);
  const key = math + logo.name;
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
    await prisma.babakDance.create({
      data: {
        logo: imagePath1,
        keyLogo: key,
        idKompetisi,
        title,
        tanggal,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/dance/competition/babak/${idKompetisi}`);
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

  const data = await getDataBabakDanceById(id);
  if (!data) return { message: "No Data Found" };

  const { title, tanggal, logo, isActive, isVote } = validatedFields.data;

  let imagePath1;
  let keyLogo;
  const math = Math.random().toString(32).slice(6);
  const key = math + logo.name;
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

  let activ;
  if (isActive === "on") {
    activ = true;
  } else {
    activ = false;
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
    await prisma.babakDance.update({
      data: {
        title,
        tanggal,
        logo: imagePath1,
        keyLogo,
        isActive: activ,
        isVote: vote,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/dance/competition/babak/${data.idKompetisi}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataBabakDanceById(id);
  if (!data) return { message: "No data found" };

  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDel = {
    key: data.keyLogo,
    bucket,
  };
  await deleteFileEvent(fileDel);

  const nilai = await getDataTeamDanceByIdBabak(id);
  if (!nilai) return { message: "No data found" };
  nilai.map(async (item: teamDance) => {
    const fileDelLogo = {
      key: item.keyLogo,
      bucket,
    };
    await deleteFileEvent(fileDelLogo);
  });

  const pemain = await getDataPemainDanceByIdBabak(id);
  if (!pemain) return { message: "No data found" };
  pemain.map(async (item: pemainDance) => {
    const fileDelFoto = {
      key: item.keyFoto,
      bucket,
    };
    await deleteFileEvent(fileDelFoto);
  });

  try {
    await prisma.babakDance.delete({
      where: { id },
    });
    await prisma.teamDance.deleteMany({
      where: { idBabak: id },
    });
    await prisma.pemainDance.deleteMany({
      where: { idBabak: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
