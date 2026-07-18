"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createFileEventPrivate,
  deleteFileEvent,
} from "@/lib/s3client/s3client";

//SCHEMA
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
  tempatLahir: z.string().min(1),
  tanggalLahir: z.string().min(1),
  alamat: z.string().min(1),
  noTelp: z.string().min(1),
  jabatan: z.string().min(1),
});

// LOGIN TEAM REGISTRASI

export const scanPemain = async (prevState: unknown, formData: FormData) => {
  const validatedFields = ScanPemainSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { metode, kodeScan, userId } = validatedFields.data;
  if (metode === "input") {
    const PemainId = await prisma.pemainDok.findUnique({
      where: { idUser: kodeScan },
    });
    if (!PemainId) return { message: "ID Pemain Tidak Sesuai" };

    const PemainAwal = await prisma.pemainDok.findUnique({
      where: { idUser: userId },
    });
    const idUserChange = Math.random().toString(32).slice(6);
    if (PemainAwal) {
      const bucket = `${process.env.FILE_BUCKET_EVENT}`;
      const fileDelFoto = {
        key: PemainAwal.keyFoto,
        bucket,
      };
      await deleteFileEvent(fileDelFoto);

      await prisma.pemainDok.update({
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
        where: { idUser: userId },
      });
    }

    const idUser = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (PemainId.idUser === kodeScan) {
      try {
        await prisma.pemainDok.update({
          where: { idUser: kodeScan },
          data: {
            nama: idUser?.name,
            idUser: idUser?.id,
            email: idUser?.email,
          },
        });
      } catch (error) {
        return { message: "Failed to update data" };
      }
      revalidatePath("/");
      redirect(`/registration/pemain?idUser=${userId}`);
    } else {
      return { message: "Kode Akses Tim Anda Tidak Sesuai. Hubungi Panitia." };
    }
  } else {
    const PemainId = await prisma.pemainDok.findUnique({
      where: { id: kodeScan },
    });
    if (!PemainId) return { message: "ID Pemain Tidak Sesuai" };

    const PemainAwal = await prisma.pemainDok.findUnique({
      where: { idUser: userId },
    });
    const idUserChange = Math.random().toString(32).slice(6);
    if (PemainAwal) {
      const bucket = `${process.env.FILE_BUCKET_EVENT}`;
      const fileDelFoto = {
        key: PemainAwal.keyFoto,
        bucket,
      };
      await deleteFileEvent(fileDelFoto);

      await prisma.pemainDok.update({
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
        where: { idUser: userId },
      });
    }

    const idUser = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (PemainId.id === kodeScan) {
      try {
        await prisma.pemainDok.update({
          where: { id: kodeScan },
          data: {
            nama: idUser?.name,
            idUser: idUser?.id,
            email: idUser?.email,
          },
        });
      } catch (error) {
        return { message: "Failed to update data" };
      }
      revalidatePath("/");
      redirect(`/registration/pemain?idUser=${userId}`);
    } else {
      return { message: "Kode Akses Tim Anda Tidak Sesuai. Hubungi Panitia." };
    }
  }
};

export const scanPemainRegisEmail = async (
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

  if (!user) {
    return { message: "error" };
  } else {
    const pemain = await prisma.pemainDok.findUnique({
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

      await prisma.pemainDok.update({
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
      await prisma.pemainDok.update({
        data: {
          idUser: user.id,
          nama: user.name,
          email: user.email,
        },
        where: { id },
      });
    } else {
      await prisma.pemainDok.update({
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

export const fillDataPemainUpdate = async (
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

  const data = await prisma.pemainDok.findUnique({
    where: { id },
  });
  if (!data) return { message: "No Data Found" };
  if (data.email !== "") {
    const {
      foto,
      nama,
      metode,
      tempatLahir,
      tanggalLahir,
      alamat,
      noTelp,
      jabatan,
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

    try {
      await prisma.pemainDok.update({
        data: {
          foto: imagePath1,
          keyFoto,
          nama,
          tempatLahir,
          tanggalLahir,
          alamat,
          noTelp,
          jabatan,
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

export const resetPemain = async (id: string) => {
  const data = await prisma.pemainDok.findUnique({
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

  const keyFoto = Math.random().toString(32).slice(6);

  await prisma.pemainDok.update({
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
