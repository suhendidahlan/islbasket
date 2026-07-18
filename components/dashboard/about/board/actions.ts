"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataBoardById } from "./data";
import { createFileWeb, deleteFileWeb } from "@/lib/s3client/s3client";

//SCHEMA

const UploadSchema = z.object({
  nama: z.string().min(1),
  kategori: z.string().min(1),
  jabatan: z.string().min(1),
  noTelp: z.string().min(1),
  email: z.string().min(1),
  ig: z.string().min(1),
  igLink: z.string().min(1),
  foto: z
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
  nama: z.string().min(1),
  kategori: z.string().min(1),
  jabatan: z.string().min(1),
  noTelp: z.string().min(1),
  email: z.string().min(1),
  ig: z.string().min(1),
  igLink: z.string().min(1),
  foto: z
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

  const { nama, kategori, jabatan, noTelp, email, ig, igLink, foto } =
    validatedFields.data;

  let imagePath1;
  const math1 = Math.random().toString(32).slice(6);
  const key1 = math1 + foto.name;
  const bucket = `${process.env.FILE_BUCKET_WEB}`;
  if (foto) {
    const file = {
      file: foto,
      key: key1,
      bucket,
    };
    await createFileWeb(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_WEB}/${bucket}/${key1}`;
    imagePath1 = fileUrl;
  } else {
    imagePath1 = "";
  }

  try {
    await prisma.boardCommittee.create({
      data: {
        nama,
        kategori,
        jabatan,
        noTelp,
        email,
        ig,
        igLink,
        foto: imagePath1,
        keyFoto: key1,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect("/dashboard/board");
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

  const data = await getDataBoardById(id);
  if (!data) return { message: "No Data Found" };

  const { nama, kategori, jabatan, noTelp, email, ig, igLink, foto } =
    validatedFields.data;

  let imagePath1;
  let keyFoto;
  const math1 = Math.random().toString(32).slice(6);
  const key1 = math1 + foto.name;
  const bucket = `${process.env.FILE_BUCKET_WEB}`;
  if (!foto || foto.size <= 0) {
    imagePath1 = data.foto;
    keyFoto = data.keyFoto;
  } else {
    const fileDel = {
      key: data.keyFoto,
      bucket,
    };
    await deleteFileWeb(fileDel);
    const file = {
      file: foto,
      key: key1,
      bucket,
    };
    await createFileWeb(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_WEB}/${bucket}/${key1}`;
    imagePath1 = fileUrl;
    keyFoto = key1;
  }

  try {
    await prisma.boardCommittee.update({
      data: {
        nama,
        kategori,
        jabatan,
        noTelp,
        email,
        ig,
        igLink,
        foto: imagePath1,
        keyFoto,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect("/dashboard/board");
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataBoardById(id);
  if (!data) return { message: "No data found" };

  const bucket = `${process.env.FILE_BUCKET_WEB}`;
  const fileDel = {
    key: data.keyFoto,
    bucket,
  };
  await deleteFileWeb(fileDel);

  try {
    await prisma.boardCommittee.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
