"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataDokumenById } from "./data";
import { createFileEvent, deleteFileEvent } from "@/lib/s3client/s3client";

//SCHEMA

const UploadSchema = z.object({
  gambar: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  filePdf: z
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
  kategori: z.string().min(1),
  title: z.string().min(1),
  subTitle: z.string().min(1),
  isi: z.string().min(1),
});

const EditSchema = z.object({
  gambar: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  filePdf: z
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
  kategori: z.string().min(1),
  title: z.string().min(1),
  subTitle: z.string().min(1),
  isi: z.string().min(1),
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

  const { gambar, filePdf, kategori, title, subTitle, isi } =
    validatedFields.data;

  let imagePath1;
  const math1 = Math.random().toString(32).slice(6);
  const key1 = math1 + gambar.name;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  if (gambar) {
    const file = {
      file: gambar,
      key: key1,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key1}`;
    imagePath1 = fileUrl;
  } else {
    imagePath1 = "";
  }

  let imagePath2;
  const math2 = Math.random().toString(32).slice(6);
  const key2 = math2 + filePdf.name;
  if (filePdf) {
    const file = {
      file: filePdf,
      key: key2,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key2}`;
    imagePath2 = fileUrl;
  } else {
    imagePath2 = "";
  }

  try {
    await prisma.dokumen.create({
      data: {
        gambar: imagePath1,
        keyGambar: key1,
        filePdf: imagePath2,
        keyFilePdf: key2,
        kategori,
        title,
        subTitle,
        isi,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");

  if (kategori === "regulasi") {
    redirect("/dashboard/regulation");
  } else if (kategori === "formulir") {
    redirect("/dashboard/formulir");
  } else if (kategori === "contohFileRegis") {
    redirect("/dashboard/formulir");
  }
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

  const data = await getDataDokumenById(id);
  if (!data) return { message: "No Data Found" };

  const { gambar, filePdf, kategori, title, subTitle, isi } =
    validatedFields.data;

  let imagePath1;
  let keyGambar;
  const math1 = Math.random().toString(32).slice(6);
  const key1 = math1 + gambar.name;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  if (!gambar || gambar.size <= 0) {
    imagePath1 = data.gambar;
    keyGambar = data.keyGambar;
  } else {
    const fileDel = {
      key: data.keyGambar,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: gambar,
      key: key1,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key1}`;
    imagePath1 = fileUrl;
    keyGambar = key1;
  }

  let imagePath2;
  let keyFilePdf;
  const math2 = Math.random().toString(32).slice(6);
  const key2 = math2 + filePdf.name;
  if (!filePdf || filePdf.size <= 0) {
    imagePath2 = data.filePdf;
    keyFilePdf = data.keyFilePdf;
  } else {
    const fileDel = {
      key: data.keyFilePdf,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: filePdf,
      key: key2,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key2}`;
    imagePath2 = fileUrl;
    keyFilePdf = key2;
  }

  try {
    await prisma.dokumen.update({
      data: {
        gambar: imagePath1,
        keyGambar,
        filePdf: imagePath2,
        keyFilePdf,
        kategori,
        title,
        subTitle,
        isi,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");

  if (kategori === "regulasi") {
    redirect("/dashboard/regulation");
  } else if (kategori === "formulir") {
    redirect("/dashboard/formulir");
  } else if (kategori === "contohFileRegis") {
    redirect("/dashboard/formulir");
  }
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataDokumenById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDelGambar = {
    key: data.keyGambar,
    bucket,
  };
  await deleteFileEvent(fileDelGambar);
  const fileDelFilePdf = {
    key: data.keyFilePdf,
    bucket,
  };
  await deleteFileEvent(fileDelFilePdf);
  try {
    await prisma.dokumen.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
