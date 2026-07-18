"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataUserById } from "./data";
import {
  createFile,
  createFilePrivate,
  createFileUsersPrivate,
  deleteFile,
  deleteFileUsers,
} from "@/lib/s3client/s3client";

//SCHEMA

const EditSchema = z.object({
  role: z.string().min(1),
});

const EditUserSchema = z.object({
  name: z.string().min(1, "Name must be more than 1 characters"),
  image: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 2000000, {
      message: "image must less than 2MB",
    }),
  telp: z.any(),
  alamat: z.any(),
});

const EditUserAdminSchema = z.object({
  name: z.string().min(1, "Name must be more than 1 characters"),
  image: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 2000000, {
      message: "image must less than 2MB",
    }),
  telp: z.any(),
  alamat: z.any(),
  role: z.any(),
  isActive: z.any(),
  diskon: z.coerce.number(),
  kredit: z.coerce.number(),
  poin: z.coerce.number(),
});

//EDIT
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

  const data = await getDataUserById(id);
  if (!data) return { message: "No Data Found" };

  const { role } = validatedFields.data;

  try {
    if (data.email !== "suhendidahlan1997@gmail.com") {
      await prisma.user.update({
        data: {
          role,
          isActive: true,
        },
        where: { id },
      });
    } else {
      await prisma.user.update({
        data: {
          role: "admin",
          isActive: true,
        },
        where: { id },
      });
    }
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/login/first`);
};

//EDIT DATA USER
export const updateDataUser = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditUserSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataUserById(id);
  if (!data) return { message: "No Data Found" };

  const { name, image, telp, alamat } = validatedFields.data;

  let imagePath1;
  let keyImage;
  const math = Math.random().toString(32).slice(6);
  const key = math + image.name;
  const bucket = `${process.env.FILE_BUCKET_USERS}`;
  if (!image || image.size <= 0) {
    imagePath1 = data.image;
    keyImage = data.keyImage;
  } else {
    const fileDel = {
      key: data.keyImage,
      bucket,
    };
    await deleteFileUsers(fileDel);
    const file = {
      file: image,
      key: key,
      bucket,
    };
    await createFileUsersPrivate(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_USERS}/${bucket}/${key}`;
    imagePath1 = fileUrl;
    keyImage = key;
  }
  try {
    await prisma.user.update({
      data: {
        name,
        image: imagePath1,
        keyImage,
        telp,
        alamat,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/user/${id}`);
};

export const updateDataUserAdmin = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditUserAdminSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataUserById(id);
  if (!data) return { message: "No Data Found" };

  const { name, image, telp, alamat, role, isActive, diskon, kredit, poin } =
    validatedFields.data;

  let imagePath1;
  let keyImage;
  const math = Math.random().toString(32).slice(6);
  const key = math + image.name;
  const bucket = `${process.env.FILE_BUCKET_USERS}`;
  if (!image || image.size <= 0) {
    imagePath1 = data.image;
    keyImage = data.keyImage;
  } else {
    const fileDel = {
      key: data.keyImage,
      bucket,
    };
    await deleteFileUsers(fileDel);
    const file = {
      file: image,
      key: key,
      bucket,
    };
    await createFileUsersPrivate(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_USERS}/${bucket}/${key}`;
    imagePath1 = fileUrl;
    keyImage = key;
  }

  let activate;
  if (isActive === "on") {
    activate = true;
  } else {
    activate = false;
  }

  try {
    await prisma.user.update({
      data: {
        name,
        image: imagePath1,
        keyImage,
        telp,
        alamat,
        role,
        isActive: activate,
        diskon,
        kredit,
        poin,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath(`/`);
  const userNew = await prisma.user.findUnique({
    where: { id },
  });
  if (userNew?.role === "user" && userNew?.isActive == true) {
    redirect(`/dashboard/user/users`);
  } else if (userNew?.role === "admin" && userNew?.isActive == true) {
    redirect(`/dashboard/user/admin`);
  } else if (userNew?.role === "pelunas" && userNew?.isActive == true) {
    redirect(`/dashboard/user/pelunas`);
  } else if (userNew?.role === "gate" && userNew?.isActive == true) {
    redirect(`/dashboard/user/gate`);
  } else if (userNew?.isActive == false) {
    redirect(`/dashboard/user/no-active-user`);
  }
};

export const deleteData = async (id: string) => {
  const data = await getDataUserById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.FILE_BUCKET_USERS}`;
  const fileDel = {
    key: data.keyImage,
    bucket,
  };
  await deleteFileUsers(fileDel);
  try {
    await prisma.user.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
