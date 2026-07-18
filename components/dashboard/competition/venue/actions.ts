"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataVenueById } from "./data";
import { createFileEvent, deleteFileEvent } from "@/lib/s3client/s3client";

//SCHEMA

const UploadSchema = z.object({
  idKompetisi: z.string().min(1),
  idRegional: z.string().min(1),
  title: z.string().min(1),
  alamat: z.string().min(1),
  gambar1: z
    .any()
    .refine((file) => file.size > 0, { message: "Image is required!" })
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    }),
  gambar2: z
    .any()
    .refine((file) => file.size > 0, { message: "Image is required!" })
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    }),
  gambar3: z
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
  alamat: z.string().min(1),
  gambar1: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  gambar2: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  gambar3: z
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

  const { idKompetisi, idRegional, title, alamat, gambar1, gambar2, gambar3 } =
    validatedFields.data;
  let imagePath1;
  const math1 = Math.random().toString(32).slice(6);
  const key1 = math1 + gambar1.name;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const url = `${process.env.FILE_ENDPOINT_EVENT}`;
  if (gambar1) {
    const file = {
      file: gambar1,
      key: key1,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${url}/${bucket}/${key1}`;
    imagePath1 = fileUrl;
  } else {
    imagePath1 = "";
  }

  let imagePath2;
  const math2 = Math.random().toString(32).slice(6);
  const key2 = math2 + gambar2.name;
  if (gambar2) {
    const file = {
      file: gambar2,
      key: key2,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${url}/${bucket}/${key2}`;
    imagePath2 = fileUrl;
  } else {
    imagePath2 = "";
  }

  let imagePath3;
  const math3 = Math.random().toString(32).slice(6);
  const key3 = math3 + gambar3.name;
  if (gambar3) {
    const file = {
      file: gambar3,
      key: key3,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${url}/${bucket}/${key3}`;
    imagePath3 = fileUrl;
  } else {
    imagePath3 = "";
  }

  try {
    await prisma.venue.create({
      data: {
        idKompetisi,
        idRegional,
        title,
        alamat,
        gambar1: imagePath1,
        keyGambar1: key1,
        gambar2: imagePath2,
        keyGambar2: key2,
        gambar3: imagePath3,
        keyGambar3: key3,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/competition/nomorTanding/${idRegional}`);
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

  const data = await getDataVenueById(id);
  if (!data) return { message: "No Data Found" };

  const { title, gambar1, gambar2, gambar3, alamat } = validatedFields.data;
  let imagePath1;
  let keyGambar1;
  const math1 = Math.random().toString(32).slice(6);
  const key1 = math1 + gambar1.name;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  if (!gambar1 || gambar1.size <= 0) {
    imagePath1 = data.gambar1;
    keyGambar1 = data.keyGambar1;
  } else {
    const fileDel = {
      key: data.keyGambar1,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: gambar1,
      key: key1,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key1}`;
    imagePath1 = fileUrl;
    keyGambar1 = key1;
  }

  let imagePath2;
  let keyGambar2;
  const math2 = Math.random().toString(32).slice(6);
  const key2 = math2 + gambar2.name;
  if (!gambar2 || gambar2.size <= 0) {
    imagePath2 = data.gambar2;
    keyGambar2 = data.keyGambar2;
  } else {
    const fileDel = {
      key: data.keyGambar2,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: gambar2,
      key: key2,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.NEO_STORAGE_ENDPOINT}/${bucket}/${key2}`;
    imagePath2 = fileUrl;
    keyGambar2 = key2;
  }

  let imagePath3;
  let keyGambar3;
  const math3 = Math.random().toString(32).slice(6);
  const key3 = math3 + gambar3.name;
  if (!gambar3 || gambar3.size <= 0) {
    imagePath3 = data.gambar3;
    keyGambar3 = data.keyGambar3;
  } else {
    const fileDel = {
      key: data.keyGambar3,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: gambar3,
      key: key3,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.NEO_STORAGE_ENDPOINT}/${bucket}/${key3}`;
    imagePath3 = fileUrl;
    keyGambar3 = key3;
  }

  try {
    await prisma.venue.update({
      data: {
        title,
        gambar1: imagePath1,
        keyGambar1,
        gambar2: imagePath2,
        keyGambar2,
        gambar3: imagePath3,
        keyGambar3,
        alamat,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/competition/nomorTanding/${data.idRegional}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataVenueById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDelGambar1 = {
    key: data.keyGambar1,
    bucket,
  };
  await deleteFileEvent(fileDelGambar1);
  const fileDelGambar2 = {
    key: data.keyGambar2,
    bucket,
  };
  await deleteFileEvent(fileDelGambar2);
  const fileDelGambar3 = {
    key: data.keyGambar3,
    bucket,
  };
  await deleteFileEvent(fileDelGambar3);

  try {
    await prisma.venue.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
