"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createFile,
  deleteFile,
  deleteFileEvent,
} from "@/lib/s3client/s3client";
import { getDataRefereeById } from "./data";

//SCHEMA

const UploadSchemaMany = z.object({
  idRegional: z.string().min(1),
  jabatan: z.string().min(1),
  jumlah: z.coerce.number(),
});

const EditSchema = z.object({
  idKompetisi: z.string().min(1),
  idRegional: z.string().min(1),
  idNomorTanding: z.string().min(1),
  idTeam: z.string().min(1),
  foto: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  nama: z.string().min(1),
  tempatLahir: z.string().min(1),
  tanggalLahir: z.string().min(1),
  alamat: z.string().min(1),
  email: z.string().min(1),
  noTelp: z.string().min(1),
  noPunggung: z.string().min(1),
  posisi: z.string().min(1),
  timSekolah: z.string().min(1),
  noTanding: z.string().min(1),
  kartuPelajar: z
    .any()
    .refine(
      (file) => file.size === 0 || file.type.startsWith("application/pdf"),
      {
        message: "only images are allowed",
      },
    )
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  statement: z
    .any()
    .refine(
      (file) => file.size === 0 || file.type.startsWith("application/pdf"),
      {
        message: "only images are allowed",
      },
    )
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  statusVerif: z.string().min(1),
  statusMain: z.string().min(1),
});

const EditSchemaScreening = z.object({
  foto: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  nama: z.string().min(1),
  tempatLahir: z.string().min(1),
  tanggalLahir: z.string().min(1),
  alamat: z.string().min(1),
  noTelp: z.string().min(1),
  noPunggung: z.string().min(1),
  posMain: z.string().min(1),
  kartuPelajar: z
    .any()
    .refine(
      (file) => file.size === 0 || file.type.startsWith("application/pdf"),
      {
        message: "only images are allowed",
      },
    )
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  statement: z
    .any()
    .refine(
      (file) => file.size === 0 || file.type.startsWith("application/pdf"),
      {
        message: "only images are allowed",
      },
    )
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  statusVerif: z.string().min(1),
});

//STORE

export const storeDataMany = async (prevState: unknown, formData: FormData) => {
  const validatedFields = UploadSchemaMany.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idRegional, jabatan, jumlah } = validatedFields.data;

  const reg = await prisma.kategoriRegional.findUnique({
    where: { id: idRegional },
  });

  const pemains = Array.from({ length: jumlah }).map((item, no) => {
    const idUser = Math.random().toString(32).slice(6);
    return {
      idKompetisi: reg?.idKompetisi || "",
      idRegional,
      idUser,
      nama: "",
      tempatLahir: "",
      tanggalLahir: "",
      alamat: "",
      email: "",
      noTelp: "",
      jabatan,
    };
  });

  try {
    await prisma.referee.createMany({
      data: pemains,
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataRefereeById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDelFoto = {
    key: data.keyFoto,
    bucket,
  };
  await deleteFileEvent(fileDelFoto);

  try {
    await prisma.referee.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
