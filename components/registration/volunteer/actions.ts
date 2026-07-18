"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import {
  createFileEventPrivate,
  deleteFileEvent,
} from "@/lib/s3client/s3client";
import { getDataVolunteerById } from "@/components/dashboard/volunteer/data";

//SCHEMA
const ScanPemainRegisEmailSchema = z.object({
  email: z.string().min(1),
});

const FillDataSchema = z.object({
  foto: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  metode: z.string().min(1),
  nama: z.string().min(1),
  tempatLahir: z.string().min(1),
  tanggalLahir: z.string().min(1),
  alamat: z.string().min(1),
  noTelp: z.string().min(1),
});

// LOGIN TEAM REGISTRASI

export const scanVolunteerRegisEmail = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = ScanPemainRegisEmailSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { email } = validatedFields.data;

  const user = await prisma.user.findUnique({
    where: { email, isActive: true },
  });

  const pemainNow = await prisma.volunteer.findUnique({
    where: { id },
  });

  if (!user) {
    return { message: "error" };
  } else {
    const pemain = await prisma.volunteer.findUnique({
      where: { idUser: user.id },
    });

    if (pemain) {
      const bucket = `${process.env.FILE_BUCKET_EVENT}`;
      const fileDelFoto = {
        key: pemain.keyFoto,
        bucket,
      };
      await deleteFileEvent(fileDelFoto);

      const idUserNew = Math.random().toString(32).slice(6);

      await prisma.volunteer.update({
        data: {
          idUser: idUserNew,
          nama: "",
          email: "",
          tempatLahir: "",
          tanggalLahir: "",
          alamat: "",
          noTelp: "",
          foto: "/user.jpg",
          keyFoto: "/user.jpg",
          statusVerif: "Belum Terverifikasi",
        },
        where: { idUser: user.id },
      });
      await prisma.volunteer.update({
        data: {
          idUser: user.id,
          nama: user.name,
          email: user.email,
        },
        where: { id },
      });
    } else {
      await prisma.volunteer.update({
        data: {
          idUser: user.id,
          nama: user.name,
          email: user.email,
        },
        where: { id },
      });
    }
    return { message: "success" };
  }
  // redirect(`/registration/team/akun?team=${pemainNow?.idTeam}&landing=pemain`)
};

export const fillDataVolunteerUpdate = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = FillDataSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataVolunteerById(id);
  if (!data) return { message: "No Data Found" };
  if (data.email !== "") {
    const { foto, nama, metode, tempatLahir, tanggalLahir, alamat, noTelp } =
      validatedFields.data;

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
      await prisma.volunteer.update({
        data: {
          foto: imagePath1,
          keyFoto,
          nama,
          tempatLahir,
          tanggalLahir,
          alamat,
          noTelp,
        },
        where: { id },
      });
    } catch (error) {
      return { message: "Failed to update data" };
    }
    return { message: "success" };
    // if (metode === "single") {
    //   redirect(`/registration/pemain?idUser=${data.idUser}`);
    // } else {
    //   redirect(`/registration/team/akun?team=${data.idTeam}&landing=pemain`);
    // }
  } else {
    return {
      message: "gagal",
    };
  }
};

export const resetVolunteer = async (id: string) => {
  const data = await getDataVolunteerById(id);
  if (!data) return { message: "No data found" };

  const idUserChange = Math.random().toString(32).slice(6);

  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDelFoto = {
    key: data.keyFoto,
    bucket,
  };
  await deleteFileEvent(fileDelFoto);

  const keyFoto = Math.random().toString(32).slice(6);

  await prisma.volunteer.update({
    data: {
      idUser: idUserChange,
      nama: "",
      email: "",
      tempatLahir: "",
      tanggalLahir: "",
      alamat: "",
      noTelp: "",
      foto: "/user.jpg",
      keyFoto: "/user.jpg",
      statusVerif: "Belum Terverifikasi",
    },
    where: { id },
  });
  revalidatePath("/");
  return { message: "success" };
};
