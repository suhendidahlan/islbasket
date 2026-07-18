"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataKategoriProdukSmtById } from "../data";
import { getDataListProdukSmtById } from "./data";
import { createFileWeb, deleteFileWeb } from "@/lib/s3client/s3client";

//SCHEMA

const UploadSchema = z.object({
  idKategoriSmt: z.string().min(1),
  jenis: z.string().min(1),
  title: z.string().min(1),
  deskripsi: z.string().min(1),
  harga: z.coerce.number(),
  link1: z.string().min(1),
  link2: z.string().min(1),
  image1: z
    .any()
    .refine((file) => file.size > 0, { message: "Image is required!" })
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    }),
  image2: z
    .any()
    .refine((file) => file.size > 0, { message: "Image is required!" })
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    }),
  image3: z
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
  jenis: z.string().min(1),
  title: z.string().min(1),
  deskripsi: z.string().min(1),
  harga: z.coerce.number(),
  hargaDisc: z.coerce.number(),
  link1: z.string().min(1),
  link2: z.string().min(1),
  discLabel: z.string().min(1),
  status: z.string().min(1),
  image1: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  image2: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  image3: z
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

  const {
    idKategoriSmt,
    jenis,
    title,
    deskripsi,
    harga,
    link1,
    link2,
    image1,
    image2,
    image3,
  } = validatedFields.data;

  const kategoriSmt = await getDataKategoriProdukSmtById(idKategoriSmt);

  let imagePath1;
  const math1 = Math.random().toString(32).slice(6);
  const key1 = math1 + image1.name;
  const bucket = `${process.env.FILE_BUCKET_WEB}`;
  if (image1) {
    const file = {
      file: image1,
      key: key1,
      bucket,
    };
    await createFileWeb(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_WEB}/${bucket}/${key1}`;
    imagePath1 = fileUrl;
  } else {
    imagePath1 = "";
  }

  let imagePath2;
  const math2 = Math.random().toString(32).slice(6);
  const key2 = math2 + image2.name;
  if (image2) {
    const file = {
      file: image2,
      key: key2,
      bucket,
    };
    await createFileWeb(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_WEB}/${bucket}/${key2}`;
    imagePath2 = fileUrl;
  } else {
    imagePath2 = "";
  }

  let imagePath3;
  const math3 = Math.random().toString(32).slice(6);
  const key3 = math3 + image3.name;
  if (image3) {
    const file = {
      file: image3,
      key: key3,
      bucket,
    };
    await createFileWeb(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_WEB}/${bucket}/${key3}`;
    imagePath3 = fileUrl;
  } else {
    imagePath3 = "";
  }

  try {
    await prisma.produkSmt.create({
      data: {
        idKategoriSmt,
        kategori: kategoriSmt?.title || "no data",
        jenis,
        title,
        deskripsi,
        image1: imagePath1,
        keyImage1: key1,
        image2: imagePath2,
        keyImage2: key2,
        image3: imagePath3,
        keyImage3: key3,
        harga,
        link1,
        link2,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/produkSmt/produkList/${idKategoriSmt}`);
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

  const data = await getDataListProdukSmtById(id);
  if (!data) return { message: "No Data Found" };

  const {
    jenis,
    title,
    deskripsi,
    harga,
    link1,
    link2,
    image1,
    image2,
    image3,
    hargaDisc,
    discLabel,
    status,
  } = validatedFields.data;

  let imagePath1;
  let keyImage1;
  const math1 = Math.random().toString(32).slice(6);
  const key1 = math1 + image1.name;
  const bucket = `${process.env.FILE_BUCKET_WEB}`;
  if (!image1 || image1.size <= 0) {
    imagePath1 = data.image1;
    keyImage1 = data.keyImage1;
  } else {
    const fileDel = {
      key: data.keyImage1,
      bucket,
    };
    await deleteFileWeb(fileDel);
    const file = {
      file: image1,
      key: key1,
      bucket,
    };
    await createFileWeb(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_WEB}/${bucket}/${key1}`;
    imagePath1 = fileUrl;
    keyImage1 = key1;
  }

  let imagePath2;
  let keyImage2;
  const math2 = Math.random().toString(32).slice(6);
  const key2 = math2 + image2.name;
  if (!image2 || image2.size <= 0) {
    imagePath2 = data.image2;
    keyImage2 = data.keyImage2;
  } else {
    const fileDel = {
      key: data.keyImage2,
      bucket,
    };
    await deleteFileWeb(fileDel);
    const file = {
      file: image2,
      key: key2,
      bucket,
    };
    await createFileWeb(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_WEB}/${bucket}/${key2}`;
    imagePath2 = fileUrl;
    keyImage2 = key2;
  }

  let imagePath3;
  let keyImage3;
  const math3 = Math.random().toString(32).slice(6);
  const key3 = math3 + image3.name;
  if (!image3 || image3.size <= 0) {
    imagePath3 = data.image3;
    keyImage3 = data.keyImage3;
  } else {
    const fileDel = {
      key: data.keyImage3,
      bucket,
    };
    await deleteFileWeb(fileDel);
    const file = {
      file: image3,
      key: key3,
      bucket,
    };
    await createFileWeb(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_WEB}/${bucket}/${key3}`;
    imagePath3 = fileUrl;
    keyImage3 = key3;
  }

  try {
    await prisma.produkSmt.update({
      data: {
        jenis,
        title,
        deskripsi,
        image1: imagePath1,
        keyImage1,
        image2: imagePath2,
        keyImage2,
        image3: imagePath3,
        keyImage3,
        harga,
        link1,
        link2,
        hargaDisc,
        discLabel,
        status,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/produkSmt/produkList/${data.idKategoriSmt}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataListProdukSmtById(id);
  if (!data) return { message: "No data found" };

  const bucket = `${process.env.FILE_BUCKET_WEB}`;
  const fileDelImage1 = {
    key: data.keyImage1,
    bucket,
  };
  await deleteFileWeb(fileDelImage1);
  const fileDelImage2 = {
    key: data.keyImage2,
    bucket,
  };
  await deleteFileWeb(fileDelImage2);
  const fileDelImage3 = {
    key: data.keyImage3,
    bucket,
  };
  await deleteFileWeb(fileDelImage3);

  try {
    await prisma.produkSmt.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
