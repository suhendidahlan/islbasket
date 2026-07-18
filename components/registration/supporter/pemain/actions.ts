"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import {
  createFileEventPrivate,
  deleteFileEvent,
} from "@/lib/s3client/s3client";

//SCHEMA

const FillDataSchema = z.object({
  foto: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  metode: z.string().min(1),
  nama: z.string().min(1),
  noTelp: z.string().min(1),
});

export const fillDataPemainUpdate = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = FillDataSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await prisma.pemainSup.findUnique({
    where: { id },
  });
  if (!data) return { message: "No Data Found" };
  if (data.email !== "") {
    const { foto, nama, metode, noTelp } = validatedFields.data;

    let imagePath1;
    let keyFoto;
    const math1 = Math.random().toString(32).slice(6);
    const key1 = math1 + foto.name;
    const bucket = `${process.env.FILE_BUCKET_EVENT}`;
    if (!foto || foto.size <= 0) {
      imagePath1 = data.foto;
      keyFoto = data.keyFoto;
    } else {
      const fileDel = {
        key: data.keyFoto,
        bucket,
      };
      await deleteFileEvent(fileDel);
      const file = {
        file: foto,
        key: key1,
        bucket,
      };
      await createFileEventPrivate(file);
      const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key1}`;
      imagePath1 = fileUrl;
      keyFoto = key1;
    }

    try {
      await prisma.pemainSup.update({
        data: {
          foto: imagePath1,
          keyFoto,
          nama,
          noTelp,
        },
        where: { id },
      });
    } catch (error) {
      return { message: "Failed to update data" };
    }
    return { message: "success" };
    // if (metode === "single") {
    //   redirect(`/registration/pemain?idUser=${data.idUser}`);
    // } else {
    //   redirect(`/registration/team/akun?team=${data.idTeam}&landing=pemain`);
    // }
  } else {
    return {
      message: "gagal",
    };
  }
};

export const resetPemain = async (id: string) => {
  const data = await prisma.pemainSup.findUnique({
    where: { id },
  });
  if (!data) return { message: "No data found" };

  const idUserChange = Math.random().toString(32).slice(6);

  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDelFoto = {
    key: data.keyFoto,
    bucket,
  };
  await deleteFileEvent(fileDelFoto);

  await prisma.pemainSup.update({
    data: {
      idUser: idUserChange,
      nama: "",
      email: "",
      noTelp: "",
      foto: "/user.jpg",
      keyFoto: "/user.jpg",
      statusVerif: "Belum Terverifikasi",
    },
    where: { id },
  });
  revalidatePath("/");
  return { message: "success" };
};
