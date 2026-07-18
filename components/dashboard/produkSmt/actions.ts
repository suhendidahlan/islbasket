"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataKategoriProdukSmtById } from "./data";
import { getDataListProdukSmtByIdKategori } from "./produkList/data";
import { createFileWeb, deleteFileWeb } from "@/lib/s3client/s3client";

//SCHEMA

const UploadSchema = z.object({
  title: z.string().min(1),
  deskripsi: z.string().min(1),
  logo: z
    .any()
    .refine((file) => file.size > 0, { message: "Image is required!" })
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    }),
  gambar: z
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
  title: z.string().min(1),
  deskripsi: z.string().min(1),
  logo: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  gambar: z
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

  const { logo, gambar, title, deskripsi } = validatedFields.data;

  let imagePath1;
  const math1 = Math.random().toString(32).slice(6);
  const key1 = math1 + logo.name;
  const bucket = `${process.env.FILE_BUCKET_WEB}`;
  if (logo) {
    const file = {
      file: logo,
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
  const key2 = math2 + gambar.name;
  if (gambar) {
    const file = {
      file: gambar,
      key: key2,
      bucket,
    };
    await createFileWeb(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_WEB}/${bucket}/${key2}`;
    imagePath2 = fileUrl;
  } else {
    imagePath2 = "";
  }

  try {
    await prisma.kategoriProdukSmt.create({
      data: {
        title,
        deskripsi,
        logo: imagePath1,
        keyLogo: key1,
        gambar: imagePath2,
        keyGambar: key2,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect("/dashboard/produkSmt");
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

  const data = await getDataKategoriProdukSmtById(id);
  if (!data) return { message: "No Data Found" };

  const { logo, gambar, title, deskripsi } = validatedFields.data;

  let imagePath1;
  let keyLogo;
  const math1 = Math.random().toString(32).slice(6);
  const key1 = math1 + logo.name;
  const bucket = `${process.env.FILE_BUCKET_WEB}`;
  if (!logo || logo.size <= 0) {
    imagePath1 = data.logo;
    keyLogo = data.keyLogo;
  } else {
    const fileDel = {
      key: data.keyLogo,
      bucket,
    };
    await deleteFileWeb(fileDel);
    const file = {
      file: logo,
      key: key1,
      bucket,
    };
    await createFileWeb(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_WEB}/${bucket}/${key1}`;
    imagePath1 = fileUrl;
    keyLogo = key1;
  }

  let imagePath2;
  let keyGambar;
  const math2 = Math.random().toString(32).slice(6);
  const key2 = math2 + gambar.name;
  if (!gambar || gambar.size <= 0) {
    imagePath2 = data.gambar;
    keyGambar = data.keyGambar;
  } else {
    const fileDel = {
      key: data.keyGambar,
      bucket,
    };
    await deleteFileWeb(fileDel);
    const file = {
      file: gambar,
      key: key2,
      bucket,
    };
    await createFileWeb(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_WEB}/${bucket}/${key2}`;
    imagePath2 = fileUrl;
    keyGambar = key2;
  }

  try {
    await prisma.kategoriProdukSmt.update({
      data: {
        title,
        deskripsi,
        logo: imagePath1,
        keyLogo,
        gambar: imagePath2,
        keyGambar,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect("/dashboard/produkSmt");
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataKategoriProdukSmtById(id);
  if (!data) return { message: "No data found" };

  const bucket = `${process.env.FILE_BUCKET_WEB}`;
  const fileDelLogo = {
    key: data.keyLogo,
    bucket,
  };
  await deleteFileWeb(fileDelLogo);
  const fileDelGambar = {
    key: data.keyGambar,
    bucket,
  };
  await deleteFileWeb(fileDelGambar);

  const produk = await getDataListProdukSmtByIdKategori(id);
  if (!produk) return { message: "No data found" };
  const produks = produk.map(async (item: any) => {
    const fileDelImage1 = {
      key: item.keyImage1,
      bucket,
    };
    await deleteFileWeb(fileDelImage1);
    const fileDelImage2 = {
      key: item.keyImage2,
      bucket,
    };
    await deleteFileWeb(fileDelImage2);
    const fileDelImage3 = {
      key: item.keyImage3,
      bucket,
    };
    await deleteFileWeb(fileDelImage3);
  });

  try {
    await prisma.kategoriProdukSmt.delete({
      where: { id },
    });
    await prisma.produkSmt.deleteMany({
      where: { idKategoriSmt: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
