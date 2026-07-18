"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataTeamById } from "./data";
import {
  createFileEventPrivate,
  deleteFileEvent,
} from "@/lib/s3client/s3client";

//SCHEMA

const CariTeamSchema = z.object({
  idKompetisi: z.string().min(1),
  idRegional: z.string().min(1),
  idNomorTanding: z.string().min(1),
});

const loginRegistrasiTeamSchema = z.object({
  idTeam: z.string().min(1),
  password: z.string().min(1),
});

const EditSchema = z.object({
  namaTim: z.string().min(1),
  alamat: z.string().min(1),
  julukan: z.string().min(1),
  namaSuporter: z.string().min(1),
  suratIjin: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  suratPernyataan: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  jersey: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
});

// CARI TEAMS

export const cariTeams = async (prevState: unknown, formData: FormData) => {
  const validatedFields = CariTeamSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idKompetisi, idRegional, idNomorTanding } = validatedFields.data;

  const cariTeams: any = await prisma.team.findMany({
    where: { idKompetisi, idRegional, idNomorTanding },
  });

  if (!cariTeams) {
    return { message: "ID Regional Tidak Sesuai" };
  } else {
    redirect(`/registration/listTeam/${cariTeams.idRegional}`);
  }
};

// LOGIN TEAM REGISTRASI

export const loginRegistrasiTeam = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = loginRegistrasiTeamSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idTeam, password } = validatedFields.data;

  const team = await prisma.team.findUnique({
    where: { id: idTeam },
  });
  if (team?.kodeAkses !== password) {
    return { message: "Kode Akses Tim Anda Tidak Sesuai. Hubungi Panitia." };
  } else {
    redirect(`/registration/team/akun?team=${idTeam}&landing=regis`);
  }
};

//EDIT

//Update Image

export const updateDataRegis = async (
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

  const data = await getDataTeamById(id);
  if (!data) return { message: "No Data Found" };

  const {
    namaTim,
    alamat,
    julukan,
    namaSuporter,
    suratIjin,
    suratPernyataan,
    jersey,
  } = validatedFields.data;

  let imagePath1;
  let keySuratIjin;
  const math1 = Math.random().toString(32).slice(6);
  const key1 = suratIjin.name + math1;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  if (!suratIjin || suratIjin.size <= 0) {
    imagePath1 = data.suratIjin;
    keySuratIjin = data.keySuratIjin;
  } else {
    const fileDel = {
      key: data.keySuratIjin,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: suratIjin,
      key: key1,
      bucket,
    };
    await createFileEventPrivate(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${suratIjin.name}${math1}`;
    imagePath1 = fileUrl;
    keySuratIjin = key1;
  }

  let imagePath2;
  let keySuratPernyataan;
  const math2 = Math.random().toString(32).slice(6);
  const key2 = suratPernyataan.name + math2;
  if (!suratPernyataan || suratPernyataan.size <= 0) {
    imagePath2 = data.suratPernyataan;
    keySuratPernyataan = data.keySuratPernyataan;
  } else {
    const fileDel = {
      key: data.keySuratPernyataan,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: suratPernyataan,
      key: key2,
      bucket,
    };
    await createFileEventPrivate(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${suratPernyataan.name}${math2}`;
    imagePath2 = fileUrl;
    keySuratPernyataan = key2;
  }

  let imagePath3;
  let keyJersey;
  const math3 = Math.random().toString(32).slice(6);
  const key3 = jersey.name + math3;
  if (!jersey || jersey.size <= 0) {
    imagePath3 = data.jersey;
    keyJersey = data.keyJersey;
  } else {
    const fileDel = {
      key: data.keyJersey,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: jersey,
      key: key3,
      bucket,
    };
    await createFileEventPrivate(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${jersey.name}${math3}`;
    imagePath3 = fileUrl;
    keyJersey = key3;
  }

  try {
    await prisma.team.update({
      data: {
        namaTim,
        alamat,
        julukan,
        namaSuporter,
        suratIjin: imagePath1,
        keySuratIjin,
        suratPernyataan: imagePath2,
        keySuratPernyataan,
        jersey: imagePath3,
        keyJersey,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  return { message: "success" };
};
