"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createFile,
  createFileDok,
  createFileEvent,
  deleteFile,
  deleteFileEvent,
} from "@/lib/s3client/s3client";
import {
  getDataPemainDokById,
  getDataPemainDokByIdVendor,
  getDataVendorById,
} from "./data";

//SCHEMA

const UploadSchema = z.object({
  idKompetisi: z.string().min(1),
  idRegional: z.string().min(1),
  kodeAkses: z.string().min(1),
  namaVendor: z.string().min(1),
  logo: z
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
  idKompetisi: z.string().min(1),
  idRegional: z.string().min(1),
  kodeAkses: z.string().min(1),
  namaVendor: z.string().min(1),
  logo: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
});

const UploadPemainSchemaMany = z.object({
  idVendor: z.string().min(1),
  jumlah: z.coerce.number(),
});

//STORE

export const storeDataVendor = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = UploadSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idKompetisi, idRegional, kodeAkses, namaVendor, logo } =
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
    await prisma.vendorDok.create({
      data: {
        idKompetisi,
        idRegional,
        namaVendor,
        kodeAkses,
        noTelp: "",
        deskripsi: "",
        link: "",
        logo: imagePath1,
        keyLogo: key1,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(
    `/dashboard/dokumentasi/vendor?idKompetisi=${idKompetisi}&idRegional=${idRegional}`,
  );
};

//EDIT

//Update Image

export const updateDataVendor = async (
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

  const data = await getDataVendorById(id);
  if (!data) return { message: "No Data Found" };

  const { kodeAkses, namaVendor, logo } = validatedFields.data;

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
    await prisma.vendorDok.update({
      data: {
        namaVendor,
        kodeAkses,
        logo: imagePath1,
        keyLogo,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(
    `/dashboard/dokumentasi/vendor?idKompetisi=${data.idKompetisi}&idRegional=${data.idRegional}`,
  );
};

//DELETE

//Delete Image

export const deleteDataVendor = async (id: string) => {
  const data = await getDataVendorById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDelLogo = {
    key: data.keyLogo,
    bucket,
  };
  await deleteFileEvent(fileDelLogo);

  const pemains = await getDataPemainDokByIdVendor(id);
  if (!pemains) return { message: "No data found" };
  pemains.map(async (item: any) => {
    const fileDelFoto = {
      key: item.keyFoto,
      bucket,
    };
    await deleteFileEvent(fileDelFoto);
  });

  try {
    await prisma.vendorDok.delete({
      where: { id },
    });
    await prisma.pemainDok.deleteMany({
      where: { idVendor: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};

//TEAM SCREENING

const EditSchemaScreening = z.object({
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

export const updateDataVendorScreening = async (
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

  const data = await getDataVendorById(id);
  if (!data) return { message: "No Data Found" };

  const { namaVendor, deskripsi, noTelp, link, logo, statusVerif } =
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
    await prisma.vendorDok.update({
      data: {
        namaVendor,
        deskripsi,
        noTelp,
        link,
        logo: imagePath1,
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

//PEMAIN

export const storeDataManyPemainDok = async (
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

  const { idVendor, jumlah } = validatedFields.data;
  const team = await getDataVendorById(idVendor);

  const pemains = Array.from({ length: jumlah }).map((item, no) => {
    const idUser = Math.random().toString(32).slice(6);
    return {
      idKompetisi: team ? team.idKompetisi : "",
      idRegional: team ? team.idRegional : "",
      idVendor: team ? team.id : "",
      idUser,
      vendor: team ? team.namaVendor : "",
      foto: "/user.jpg",
      keyFoto: "/user.jpg",
      nama: "",
      email: "",
      noTelp: "",
      jabatan: "",
    };
  });

  try {
    await prisma.pemainDok.createMany({
      data: pemains,
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
};

export const deleteDataPemainDok = async (id: string) => {
  const data = await getDataPemainDokById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDel = {
    key: data.keyFoto,
    bucket,
  };
  await deleteFileEvent(fileDel);

  try {
    await prisma.pemainDok.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
