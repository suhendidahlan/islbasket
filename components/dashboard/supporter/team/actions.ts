"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  getDataNilaiSupById,
  getDataPemainSupById,
  getDataPemainSupByIdTeam,
} from "./data";
import { pemainSup } from "@prisma/client";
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
  gambar: z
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
  kode: z.string().min(1),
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
  gambar: z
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
  kode: z.string().min(1),
});

const UploadPemainSchemaMany = z.object({
  idTeam: z.string().min(1),
  jabatan: z.string().min(1),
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

  const { logo, gambar, idKompetisi, idBabak, namaTim, sekolah, kode } =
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

  let imagePath2;
  const math2 = Math.random().toString(32).slice(6);
  const key2 = math2 + gambar.name;
  if (gambar) {
    const file = {
      file: gambar,
      key: key2,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key2}`;
    imagePath2 = fileUrl;
  } else {
    imagePath2 = "";
  }

  try {
    await prisma.nilaiSup.create({
      data: {
        logo: imagePath1,
        keyLogo: key1,
        gambar: imagePath2,
        keyGambar: key2,
        idKompetisi,
        idBabak,
        namaTim,
        sekolah,
        kode,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/supporter/team/${idBabak}`);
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

  const data = await getDataNilaiSupById(id);
  if (!data) return { message: "No Data Found" };

  const { logo, gambar, idKompetisi, idBabak, namaTim, sekolah, kode } =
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

  let imagePath2;
  let keyGambar;
  const math2 = Math.random().toString(32).slice(6);
  const key2 = math2 + gambar.name;
  if (!gambar || gambar.size <= 0) {
    imagePath2 = data.gambar;
    keyGambar = data.keyGambar;
  } else {
    const fileDel = {
      key: data.keyGambar,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: gambar,
      key: key2,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key2}`;
    imagePath2 = fileUrl;
    keyGambar = key2;
  }

  try {
    await prisma.nilaiSup.update({
      data: {
        logo: imagePath1,
        keyLogo,
        gambar: imagePath2,
        keyGambar,
        idKompetisi,
        idBabak,
        namaTim,
        sekolah,
        kode,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/supporter/team/${idBabak}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataNilaiSupById(id);
  if (!data) return { message: "No data found" };

  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDelLogo = {
    key: data.keyLogo,
    bucket,
  };
  await deleteFileEvent(fileDelLogo);
  const fileDelGambar = {
    key: data.keyGambar,
    bucket,
  };
  await deleteFileEvent(fileDelGambar);

  const pemain = await getDataPemainSupByIdTeam(id);
  if (!pemain) return { message: "No data found" };
  pemain.map(async (item: pemainSup) => {
    const fileDelFoto = {
      key: item.keyFoto,
      bucket,
    };
    await deleteFileEvent(fileDelFoto);
  });

  try {
    await prisma.nilaiSup.delete({
      where: { id },
    });
    await prisma.pemainSup.deleteMany({
      where: { idTeam: id },
    });
    await prisma.kVote.deleteMany({
      where: { idTeamA: id, idTeamB: id, idTeamC: id },
    });
    await prisma.pVote.deleteMany({
      where: { idTeam: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};

// PEMAIN SUPPORTIVE

export const storeDataManySup = async (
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

  const { idTeam, jabatan, jumlah } = validatedFields.data;
  const team = await getDataNilaiSupById(idTeam);

  const pemains = Array.from({ length: jumlah }).map((item, no) => {
    const idUser = Math.random().toString(32).slice(6);
    return {
      idKompetisi: team ? team.idKompetisi : "",
      idBabak: team ? team.idBabak : "",
      idTeam,
      idUser,
      sekolah: team ? team.sekolah : "",
      foto: "/user.jpg",
      keyFoto: "/user.jpg",
      nama: "",
      email: "",
      noTelp: "",
      jabatan,
    };
  });

  try {
    await prisma.pemainSup.createMany({
      data: pemains,
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  return { message: "success" };
};

export const deleteDataPemainSup = async (id: string) => {
  const data = await getDataPemainSupById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDel = {
    key: data.keyFoto,
    bucket,
  };
  await deleteFileEvent(fileDel);

  try {
    await prisma.pemainSup.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
