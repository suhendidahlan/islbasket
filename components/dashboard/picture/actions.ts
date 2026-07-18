"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataImageById } from "./data";
import { createFileWeb, deleteFileWeb } from "@/lib/s3client/s3client";

//SCHEMA

const UploadSchema = z.object({
  kategori: z.string().min(1),
  title: z.string().min(1),
  link: z.string().min(1),
  image: z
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
  image: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  link: z.string().min(1),
});

//STORE

export const storeDataImage = async (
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

  const { kategori, title, image, link } = validatedFields.data;

  let imagePath1;
  const math = Math.random().toString(32).slice(6);
  const key = math + image.name;
  const bucket = `${process.env.FILE_BUCKET_WEB}`;
  if (image) {
    const file = {
      file: image,
      key: key,
      bucket,
    };
    await createFileWeb(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_WEB}/${bucket}/${key}`;
    imagePath1 = fileUrl;
  } else {
    imagePath1 = "";
  }

  try {
    await prisma.gambar.create({
      data: {
        kategori,
        title,
        image: imagePath1,
        keyImage: key,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/picture/${link}`);
};

//EDIT

//Update Image

export const updateDataImage = async (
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

  const data = await getDataImageById(id);
  if (!data) return { message: "No Data Found" };

  const { image, link } = validatedFields.data;

  let imagePath1;
  let keyImage;
  const math = Math.random().toString(32).slice(6);
  const key = math + image.name;
  const bucket = `${process.env.FILE_BUCKET_WEB}`;
  if (!image || image.size <= 0) {
    imagePath1 = data.image;
    keyImage = data.keyImage;
  } else {
    const fileDel = {
      key: data.keyImage,
      bucket,
    };
    await deleteFileWeb(fileDel);
    const file = {
      file: image,
      key: key,
      bucket,
    };
    await createFileWeb(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_WEB}/${bucket}/${key}`;
    imagePath1 = fileUrl;
    keyImage = key;
  }

  try {
    await prisma.gambar.update({
      data: {
        image: imagePath1,
        keyImage,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/picture/${link}`);
};

//DELETE

//Delete Image

export const deleteDataImage = async (id: string) => {
  const data = await getDataImageById(id);
  if (!data) return { message: "No data found" };

  const bucket = `${process.env.FILE_BUCKET_WEB}`;
  const fileDel = {
    key: data.keyImage,
    bucket,
  };
  await deleteFileWeb(fileDel);

  try {
    await prisma.gambar.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
