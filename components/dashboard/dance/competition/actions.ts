"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { babakDance, pemainDance, teamDance } from "@prisma/client";
import { createFileEvent, deleteFileEvent } from "@/lib/s3client/s3client";
import { getDataKompetisiDanceById } from "./data";
import {
  getDataPemainDanceByIdKompetisi,
  getDataTeamDanceByIdKompetisi,
} from "../team/data";
import { getDataBabakDanceByIdKompetisi } from "./babak/data";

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
  isActive: z.string().min(1),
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
    await prisma.kompetisiDance.create({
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
  redirect("/dashboard/dance/competition");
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

  const data = await getDataKompetisiDanceById(id);
  if (!data) return { message: "No Data Found" };

  const {
    logo,
    title,
    mainComp,
    regional,
    venue,
    subTitle,
    deskripsi,
    isActive,
  } = validatedFields.data;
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

  try {
    await prisma.kompetisiDance.update({
      data: {
        logo: imagePath1,
        keyLogo,
        title,
        mainComp,
        regional,
        venue,
        subTitle,
        deskripsi,
        isActive: activ,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect("/dashboard/dance/competition");
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataKompetisiDanceById(id);
  if (!data) return { message: "No data found" };

  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDel = {
    key: data.keyLogo,
    bucket,
  };
  await deleteFileEvent(fileDel);

  const babak = await getDataBabakDanceByIdKompetisi(id);
  if (!babak) return { message: "No data found" };
  const bbk = babak.map(async (item: babakDance) => {
    const fileDelBbk = {
      key: item.keyLogo,
      bucket,
    };
    await deleteFileEvent(fileDelBbk);
  });

  const nilai = await getDataTeamDanceByIdKompetisi(id);
  if (!nilai) return { message: "No data found" };
  const tim = nilai.map(async (item: teamDance) => {
    const fileDelLogo = {
      key: item.keyLogo,
      bucket,
    };
    await deleteFileEvent(fileDelLogo);
  });

  const pemain = await getDataPemainDanceByIdKompetisi(id);
  if (!pemain) return { message: "No data found" };
  const pemains = pemain.map(async (item: pemainDance) => {
    const fileDelFoto = {
      key: item.keyFoto,
      bucket,
    };
    await deleteFileEvent(fileDelFoto);
  });

  try {
    await prisma.kompetisiDance.delete({
      where: { id },
    });
    await prisma.babakDance.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.teamDance.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.pemainDance.deleteMany({
      where: { idKompetisi: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
