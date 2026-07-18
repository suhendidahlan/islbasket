"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  createFileEventPrivate,
  deleteFileEvent,
} from "@/lib/s3client/s3client";
import { getDataVolunteerById } from "../../volunteer/data";

//SCHEMA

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
  statusVerif: z.string().min(1),
});

//Update Image

export const updateDataVolunteerScreening = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditSchemaScreening.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataVolunteerById(id);
  if (!data) return { message: "No Data Found" };

  const { foto, nama, tempatLahir, tanggalLahir, alamat, noTelp, statusVerif } =
    validatedFields.data;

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
    await prisma.volunteer.update({
      data: {
        foto: imagePath1,
        keyFoto,
        nama,
        tempatLahir,
        tanggalLahir,
        alamat,
        noTelp,
        statusVerif,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  return { message: "success" };
};
