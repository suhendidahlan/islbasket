"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { pemainDance } from "@prisma/client";
import { createFileEvent, deleteFileEvent } from "@/lib/s3client/s3client";
import {
  getDataPemainDanceById,
  getDataPemainDanceByIdTeam,
  getDataTeamDanceById,
} from "./data";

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
  idKompetisi: z.string().min(1),
  idBabak: z.string().min(1),
  namaTim: z.string().min(1),
  sekolah: z.string().min(1),
  kodeAkses: z.string().min(1),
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
  idKompetisi: z.string().min(1),
  idBabak: z.string().min(1),
  namaTim: z.string().min(1),
  sekolah: z.string().min(1),
  kodeAkses: z.string().min(1),
  performYt: z.string(),
});

const UploadPemainSchemaMany = z.object({
  idTeam: z.string().min(1),
  jumlah: z.coerce.number(),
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

  const { logo, idKompetisi, idBabak, namaTim, sekolah, kodeAkses } =
    validatedFields.data;

  let imagePath1;
  const math1 = Math.random().toString(32).slice(6);
  const key1 = math1 + logo.name;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  if (logo) {
    const file = {
      file: logo,
      key: key1,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key1}`;
    imagePath1 = fileUrl;
  } else {
    imagePath1 = "";
  }

  try {
    await prisma.teamDance.create({
      data: {
        logo: imagePath1,
        keyLogo: key1,
        idKompetisi,
        idBabak,
        namaTim,
        namaSekolah: sekolah,
        kodeAkses,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/dance/team/${idBabak}`);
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

  const data = await getDataTeamDanceById(id);
  if (!data) return { message: "No Data Found" };

  const { logo, idKompetisi, idBabak, namaTim, sekolah, kodeAkses, performYt } =
    validatedFields.data;

  let imagePath1;
  let keyLogo;
  const math1 = Math.random().toString(32).slice(6);
  const key1 = math1 + logo.name;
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
      key: key1,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key1}`;
    imagePath1 = fileUrl;
    keyLogo = key1;
  }

  try {
    await prisma.teamDance.update({
      data: {
        logo: imagePath1,
        keyLogo,
        idKompetisi,
        idBabak,
        namaTim,
        namaSekolah: sekolah,
        kodeAkses,
        performYt,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/dance/team/${idBabak}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataTeamDanceById(id);
  if (!data) return { message: "No data found" };

  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDelLogo = {
    key: data.keyLogo,
    bucket,
  };
  await deleteFileEvent(fileDelLogo);

  const pemain = await getDataPemainDanceByIdTeam(id);
  if (!pemain) return { message: "No data found" };
  pemain.map(async (item: pemainDance) => {
    const fileDelFoto = {
      key: item.keyFoto,
      bucket,
    };
    await deleteFileEvent(fileDelFoto);
  });

  try {
    await prisma.teamDance.delete({
      where: { id },
    });
    await prisma.pemainDance.deleteMany({
      where: { idTeam: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};

// PEMAIN SUPPORTIVE

export const storeDataManyDance = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = UploadPemainSchemaMany.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idTeam, jumlah } = validatedFields.data;
  const team = await getDataTeamDanceById(idTeam);

  const pemains = Array.from({ length: jumlah }).map((item, no) => {
    const idUser = Math.random().toString(32).slice(6);
    return {
      idKompetisi: team ? team.idKompetisi : "",
      idBabak: team ? team.idBabak : "",
      idTeam,
      idUser,
      timSekolah: team ? team.namaSekolah : "",
      foto: "/user.jpg",
      keyFoto: "/user.jpg",
      nama: "",
      email: "",
      noTelp: "",
    };
  });

  try {
    await prisma.pemainDance.createMany({
      data: pemains,
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
};

export const deleteDataPemainDance = async (id: string) => {
  const data = await getDataPemainDanceById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDel = {
    key: data.keyFoto,
    bucket,
  };
  await deleteFileEvent(fileDel);

  try {
    await prisma.pemainDance.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
