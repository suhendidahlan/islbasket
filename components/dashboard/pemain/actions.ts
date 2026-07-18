"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataPemainById } from "./data";
import {
  createFileEventPrivate,
  deleteFileEvent,
} from "@/lib/s3client/s3client";

//SCHEMA

const UploadSchema = z.object({
  idKompetisi: z.string().min(1),
  idRegional: z.string().min(1),
  idNomorTanding: z.string().min(1),
  idTeam: z.string().min(1),
  posisi: z.string().min(1),
  timSekolah: z.string().min(1),
  noTanding: z.string().min(1),
});
const UploadSchemaMany = z.object({
  idKompetisi: z.string().min(1),
  idRegional: z.string().min(1),
  idNomorTanding: z.string().min(1),
  idTeam: z.string().min(1),
  posisi: z.string().min(1),
  timSekolah: z.string().min(1),
  noTanding: z.string().min(1),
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

  const {
    idKompetisi,
    idRegional,
    idNomorTanding,
    idTeam,
    posisi,
    timSekolah,
    noTanding,
  } = validatedFields.data;

  const idUser = Math.random().toString(32).slice(6);

  try {
    await prisma.pemain.create({
      data: {
        idKompetisi,
        idRegional,
        idNomorTanding,
        idTeam,
        idUser,
        nama: "",
        tempatLahir: "",
        tanggalLahir: "",
        alamat: "",
        email: "",
        noTelp: "",
        noPunggung: "",
        jabatan: posisi === "pemain" ? "pemain" : "official",
        posisi,
        timSekolah,
        noTanding,
        statusMain: "",
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/pemain/listPemain/${idTeam}`);
};

export const storeDataMany = async (prevState: unknown, formData: FormData) => {
  const validatedFields = UploadSchemaMany.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const {
    idKompetisi,
    idRegional,
    idNomorTanding,
    idTeam,
    posisi,
    timSekolah,
    noTanding,
    jumlah,
  } = validatedFields.data;

  const pemains = Array.from({ length: jumlah }).map((item, no) => {
    const idUser = Math.random().toString(32).slice(6);
    return {
      idKompetisi,
      idRegional,
      idNomorTanding,
      idTeam,
      idUser,
      nama: "",
      tempatLahir: "",
      tanggalLahir: "",
      alamat: "",
      email: "",
      noTelp: "",
      noPunggung: "",
      jabatan: posisi === "pemain" ? "pemain" : "official",
      posisi,
      timSekolah,
      noTanding,
      statusMain: "",
    };
  });

  try {
    await prisma.pemain.createMany({
      data: pemains,
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  return { message: "success" };
};

//EDIT

//Update Image

export const updateDataPemainScreening = async (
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

  const data = await getDataPemainById(id);
  if (!data) return { message: "No Data Found" };

  const {
    foto,
    nama,
    tempatLahir,
    tanggalLahir,
    alamat,
    noTelp,
    noPunggung,
    posMain,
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
    await prisma.pemain.update({
      data: {
        foto: imagePath1,
        keyFoto,
        nama,
        tempatLahir,
        tanggalLahir,
        alamat,
        noTelp,
        noPunggung,
        posMain,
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

  const data = await getDataPemainById(id);
  if (!data) return { message: "No Data Found" };

  const {
    idKompetisi,
    idRegional,
    idNomorTanding,
    idTeam,
    foto,
    nama,
    tempatLahir,
    tanggalLahir,
    alamat,
    email,
    noTelp,
    noPunggung,
    posisi,
    timSekolah,
    noTanding,
    kartuPelajar,
    statement,
    statusVerif,
    statusMain,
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
    await prisma.pemain.update({
      data: {
        idKompetisi,
        idRegional,
        idNomorTanding,
        idTeam,
        foto: imagePath1,
        keyFoto,
        nama,
        tempatLahir,
        tanggalLahir,
        alamat,
        email,
        noTelp,
        noPunggung,
        posisi,
        timSekolah,
        noTanding,
        kartuPelajar: imagePath2,
        keyKartuPelajar,
        statement: imagePath3,
        keyStatement,
        statusVerif,
        statusMain,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/teams/pemain/${idTeam}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataPemainById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDelFoto = {
    key: data.keyFoto,
    bucket,
  };
  await deleteFileEvent(fileDelFoto);
  const fileDelKartuPelajar = {
    key: data.keyKartuPelajar,
    bucket,
  };
  await deleteFileEvent(fileDelKartuPelajar);
  const fileDelStatement = {
    key: data.keyStatement,
    bucket,
  };
  await deleteFileEvent(fileDelStatement);

  try {
    await prisma.pemain.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
