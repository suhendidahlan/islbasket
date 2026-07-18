"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  createFileEventPrivate,
  deleteFileEvent,
} from "@/lib/s3client/s3client";
import {
  getDataPemainDanceById,
  getDataTeamDanceById,
} from "../../dance/team/data";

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
  kartuPelajar: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  statement: z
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

//Update Image

export const updateDataPemainDanceScreening = async (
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

  const data = await getDataPemainDanceById(id);
  if (!data) return { message: "No Data Found" };

  const {
    foto,
    nama,
    tempatLahir,
    tanggalLahir,
    alamat,
    noTelp,
    kartuPelajar,
    statement,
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

  let imagePath2;
  let keyKartuPelajar;
  const math2 = Math.random().toString(32).slice(6);
  const key2 = math2 + kartuPelajar.name;
  if (!kartuPelajar || kartuPelajar.size <= 0) {
    imagePath2 = data.kartuPelajar;
    keyKartuPelajar = data.keyKartuPelajar;
  } else {
    const fileDel = {
      key: data.keyKartuPelajar,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: kartuPelajar,
      key: key2,
      bucket,
    };
    await createFileEventPrivate(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key2}`;
    imagePath2 = fileUrl;
    keyKartuPelajar = key2;
  }

  let imagePath3;
  let keyStatement;
  const math3 = Math.random().toString(32).slice(6);
  const key3 = math3 + statement.name;
  if (!statement || statement.size <= 0) {
    imagePath3 = data.statement;
    keyStatement = data.keyStatement;
  } else {
    const fileDel = {
      key: data.keyStatement,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: statement,
      key: key3,
      bucket,
    };
    await createFileEventPrivate(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key3}`;
    imagePath3 = fileUrl;
    keyStatement = key3;
  }

  try {
    await prisma.pemainDance.update({
      data: {
        foto: imagePath1,
        keyFoto,
        nama,
        tempatLahir,
        tanggalLahir,
        alamat,
        noTelp,
        kartuPelajar: imagePath2,
        keyKartuPelajar,
        statement: imagePath3,
        keyStatement,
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
  namaTim: z.string().min(1),
  tema: z.string().min(1),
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

export const updateDataTeamDanceScreening = async (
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

  const data = await getDataTeamDanceById(id);
  if (!data) return { message: "No Data Found" };

  const { namaTim, tema, suratIjin, suratPernyataan, logo, statusVerif } =
    validatedFields.data;

  let imagePath1;
  let keySuratIjin;
  const math1 = Math.random().toString(32).slice(6);
  const key1 = math1 + suratIjin.name;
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
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key1}`;
    imagePath1 = fileUrl;
    keySuratIjin = key1;
  }

  let imagePath2;
  let keySuratPernyataan;
  const math2 = Math.random().toString(32).slice(6);
  const key2 = math2 + suratPernyataan.name;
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
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key2}`;
    imagePath2 = fileUrl;
    keySuratPernyataan = key2;
  }

  let imagePath3;
  let keyLogo;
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
    await createFileEventPrivate(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key3}`;
    imagePath3 = fileUrl;
    keyLogo = key3;
  }

  try {
    await prisma.teamDance.update({
      data: {
        namaTim,
        tema,
        suratIjin: imagePath1,
        keySuratIjin,
        suratPernyataan: imagePath2,
        keySuratPernyataan,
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
