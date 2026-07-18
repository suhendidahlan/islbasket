"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createFileEvent,
  createFileEventPrivate,
  deleteFileEvent,
} from "@/lib/s3client/s3client";
import { getDataNilaiSupById } from "@/components/dashboard/supporter/team/data";

//SCHEMA
const loginRegistrasiTeamSchema = z.object({
  idTeam: z.string().min(1),
  password: z.string().min(1),
});

const EditSchema = z.object({
  namaTim: z.string().min(1),
  chants: z.string(),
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

const ScanPemainSchema = z.object({
  metode: z.string().min(1),
  userId: z.string().min(1),
  kodeScan: z.string().min(1),
});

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
  noTelp: z.string().min(1),
});

// LOGIN TEAM REGISTRASI
export const loginRegistrasiTeamSup = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = loginRegistrasiTeamSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idTeam, password } = validatedFields.data;

  const team = await prisma.nilaiSup.findUnique({
    where: { id: idTeam },
  });
  if (team?.kode !== password) {
    return { message: "Kode Akses Tim Anda Tidak Sesuai. Hubungi Panitia." };
  } else {
    redirect(`/registration/supporter/akun?team=${idTeam}&landing=regis`);
  }
};

export const scanPemainRegisEmailSup = async (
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

  const pemainNow = await prisma.pemainSup.findUnique({
    where: { id },
  });

  if (!user) {
    return { message: "error" };
  } else {
    const pemain = await prisma.pemainSup.findUnique({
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

      await prisma.pemainSup.update({
        data: {
          idUser: idUserNew,
          nama: "",
          email: "",
          noTelp: "",
          foto: "/user.jpg",
          keyFoto: "/user.jpg",
        },
        where: { idUser: user.id },
      });
      await prisma.pemainSup.update({
        data: {
          idUser: user.id,
          nama: user.name,
          email: user.email,
        },
        where: { id },
      });
    } else {
      await prisma.pemainSup.update({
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

export const fillDataPemainUpdateSup = async (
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

  const data = await prisma.pemainSup.findUnique({
    where: { id },
  });
  if (!data) return { message: "No Data Found" };
  if (data.email !== "") {
    const { foto, nama, metode, noTelp } = validatedFields.data;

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
      await prisma.pemainSup.update({
        data: {
          foto: imagePath1,
          keyFoto,
          nama,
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

export const resetPemainSup = async (id: string) => {
  const data = await prisma.pemainSup.findUnique({
    where: { id },
  });
  if (!data) return { message: "No data found" };

  const idUserChange = Math.random().toString(32).slice(6);

  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDelFoto = {
    key: data.keyFoto,
    bucket,
  };
  await deleteFileEvent(fileDelFoto);

  await prisma.pemainSup.update({
    data: {
      idUser: idUserChange,
      nama: "",
      email: "",
      noTelp: "",
      foto: "/user.jpg",
      keyFoto: "/user.jpg",
    },
    where: { id },
  });
  revalidatePath("/");
  return { message: "success" };
};

export const updateDataTeamSup = async (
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

  const data = await getDataNilaiSupById(id);
  if (!data) return { message: "No Data Found" };

  const { namaTim, chants, logo } = validatedFields.data;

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
    await prisma.nilaiSup.update({
      data: {
        namaTim,
        chants,
        logo: imagePath1,
        keyLogo,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
};
