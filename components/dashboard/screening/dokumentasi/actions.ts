"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  createFileEvent,
  createFileEventPrivate,
  deleteFileEvent,
} from "@/lib/s3client/s3client";
import {
  getDataPemainDokById,
  getDataVendorById,
} from "../../dokumentasi/data";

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
  jabatan: z.string().min(1),
  statusVerif: z.string().min(1),
});

//Update Image

export const updateDataPemainDokScreening = async (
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

  const data = await getDataPemainDokById(id);
  if (!data) return { message: "No Data Found" };

  const {
    foto,
    nama,
    tempatLahir,
    tanggalLahir,
    alamat,
    noTelp,
    jabatan,
    statusVerif,
  } = validatedFields.data;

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
    await prisma.pemainDok.update({
      data: {
        foto: imagePath1,
        keyFoto,
        nama,
        tempatLahir,
        tanggalLahir,
        alamat,
        noTelp,
        jabatan,
        statusVerif,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  return { message: "success" };
};

//TEAM SCREENING

const EditSchemaTeamScreening = z.object({
  namaVendor: z.string().min(1),
  deskripsi: z.string().min(1),
  noTelp: z.string().min(1),
  link: z.string().min(1),
  logo: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  statusVerif: z.string().min(1),
});

export const updateDataVendorDokScreening = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditSchemaTeamScreening.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataVendorById(id);
  if (!data) return { message: "No Data Found" };

  const { namaVendor, deskripsi, noTelp, link, logo, statusVerif } =
    validatedFields.data;

  let imagePath3;
  let keyLogo;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const math3 = Math.random().toString(32).slice(6);
  const key3 = math3 + logo.name;
  if (!logo || logo.size <= 0) {
    imagePath3 = data.logo;
    keyLogo = data.keyLogo;
  } else {
    const fileDel = {
      key: data.keyLogo,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: logo,
      key: key3,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key3}`;
    imagePath3 = fileUrl;
    keyLogo = key3;
  }

  try {
    await prisma.vendorDok.update({
      data: {
        namaVendor,
        deskripsi,
        noTelp,
        link,
        logo: imagePath3,
        keyLogo,
        statusVerif,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  return { message: "success" };
};
