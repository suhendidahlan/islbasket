"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataPemainById } from "@/components/dashboard/pemain/data";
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
  noPunggung: z.string().min(1),
  posMain: z.string().min(1),
  kartuPelajar: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  statement: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
});

const FillDataSchemaOfficial = z.object({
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
    const PemainId = await prisma.pemain.findUnique({
      where: { idUser: kodeScan },
    });
    if (!PemainId) return { message: "ID Pemain Tidak Sesuai" };

    const PemainAwal = await prisma.pemain.findUnique({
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
      const fileDelKartuPelajar = {
        key: PemainAwal.keyKartuPelajar,
        bucket,
      };
      await deleteFileEvent(fileDelKartuPelajar);
      const fileDelStatement = {
        key: PemainAwal.keyStatement,
        bucket,
      };
      await deleteFileEvent(fileDelStatement);

      await prisma.pemain.update({
        data: {
          idUser: idUserChange,
          nama: "",
          email: "",
          tempatLahir: "",
          tanggalLahir: "",
          alamat: "",
          noTelp: "",
          noPunggung: "",
          posMain: "",
          foto: "/user.jpg",
          keyFoto: "/user.jpg",
          kartuPelajar: "/dokumen.jpg",
          keyKartuPelajar: "/dokumen.jpg",
          statement: "/dokumen.jpg",
          keyStatement: "/dokumen.jpg",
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
        await prisma.pemain.update({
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
    const PemainId = await prisma.pemain.findUnique({
      where: { id: kodeScan },
    });
    if (!PemainId) return { message: "ID Pemain Tidak Sesuai" };

    const PemainAwal = await prisma.pemain.findUnique({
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
      const fileDelKartuPelajar = {
        key: PemainAwal.keyKartuPelajar,
        bucket,
      };
      await deleteFileEvent(fileDelKartuPelajar);
      const fileDelStatement = {
        key: PemainAwal.keyStatement,
        bucket,
      };
      await deleteFileEvent(fileDelStatement);

      await prisma.pemain.update({
        data: {
          idUser: idUserChange,
          nama: "",
          email: "",
          tempatLahir: "",
          tanggalLahir: "",
          alamat: "",
          noTelp: "",
          noPunggung: "",
          posMain: "",
          foto: "/user.jpg",
          keyFoto: "/user.jpg",
          kartuPelajar: "/dokumen.jpg",
          keyKartuPelajar: "/dokumen.jpg",
          statement: "/dokumen.jpg",
          keyStatement: "/dokumen.jpg",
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
        await prisma.pemain.update({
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

  const pemainNow = await prisma.pemain.findUnique({
    where: { id },
  });

  if (!user) {
    return { message: "error" };
  } else {
    const pemain = await prisma.pemain.findUnique({
      where: { idUser: user.id },
    });

    if (pemain) {
      const bucket = `${process.env.FILE_BUCKET_EVENT}`;
      const fileDelFoto = {
        key: pemain.keyFoto,
        bucket,
      };
      await deleteFileEvent(fileDelFoto);
      const fileDelKartuPelajar = {
        key: pemain.keyKartuPelajar,
        bucket,
      };
      await deleteFileEvent(fileDelKartuPelajar);
      const fileDelStatement = {
        key: pemain.keyStatement,
        bucket,
      };
      await deleteFileEvent(fileDelStatement);
      const idUserNew = Math.random().toString(32).slice(6);

      await prisma.pemain.update({
        data: {
          idUser: idUserNew,
          nama: "",
          email: "",
          tempatLahir: "",
          tanggalLahir: "",
          alamat: "",
          noTelp: "",
          noPunggung: "",
          posMain: "",
          foto: "/user.jpg",
          keyFoto: "/user.jpg",
          kartuPelajar: "/dokumen.jpg",
          keyKartuPelajar: "/dokumen.jpg",
          statement: "/dokumen.jpg",
          keyStatement: "/dokumen.jpg",
          statusVerif: "Belum Terverifikasi",
        },
        where: { idUser: user.id },
      });
      await prisma.pemain.update({
        data: {
          idUser: user.id,
          nama: user.name,
          email: user.email,
        },
        where: { id },
      });
    } else {
      await prisma.pemain.update({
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

  const data = await getDataPemainById(id);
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
      noPunggung,
      posMain,
      kartuPelajar,
      statement,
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

    let imagePath2;
    let keyKartuPelajar;
    const math2 = Math.random().toString(32).slice(6);
    const key2 = math2 + kartuPelajar.name;
    if (!kartuPelajar || kartuPelajar.size <= 0) {
      imagePath2 = data.kartuPelajar;
      keyKartuPelajar = data.keyKartuPelajar;
    } else {
      const fileDel = {
        key: data.keyKartuPelajar,
        bucket,
      };
      await deleteFileEvent(fileDel);
      const file = {
        file: kartuPelajar,
        key: key2,
        bucket,
      };
      await createFileEventPrivate(file);
      const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key2}`;
      imagePath2 = fileUrl;
      keyKartuPelajar = key2;
    }

    let imagePath3;
    let keyStatement;
    const math3 = Math.random().toString(32).slice(6);
    const key3 = math3 + statement.name;
    if (!statement || statement.size <= 0) {
      imagePath3 = data.statement;
      keyStatement = data.keyStatement;
    } else {
      const fileDel = {
        key: data.keyStatement,
        bucket,
      };
      await deleteFileEvent(fileDel);
      const file = {
        file: statement,
        key: key3,
        bucket,
      };
      await createFileEventPrivate(file);
      const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key3}`;
      imagePath3 = fileUrl;
      keyStatement = key3;
    }

    try {
      await prisma.pemain.update({
        data: {
          foto: imagePath1,
          keyFoto,
          nama,
          tempatLahir,
          tanggalLahir,
          alamat,
          noTelp,
          noPunggung: data.jabatan === "pemain" ? noPunggung : "",
          posMain: data.jabatan === "pemain" ? posMain : "",
          kartuPelajar: imagePath2,
          keyKartuPelajar,
          statement: imagePath3,
          keyStatement,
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

export const fillDataOfficialUpdate = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = FillDataSchemaOfficial.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataPemainById(id);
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
      await prisma.pemain.update({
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

export const resetPemain = async (id: string) => {
  const data = await getDataPemainById(id);
  if (!data) return { message: "No data found" };

  const idUserChange = Math.random().toString(32).slice(6);

  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDelFoto = {
    key: data.keyFoto,
    bucket,
  };
  await deleteFileEvent(fileDelFoto);
  const fileDelKartuPelajar = {
    key: data.keyKartuPelajar,
    bucket,
  };
  await deleteFileEvent(fileDelKartuPelajar);
  const fileDelStatement = {
    key: data.keyStatement,
    bucket,
  };
  await deleteFileEvent(fileDelStatement);

  await prisma.pemain.update({
    data: {
      idUser: idUserChange,
      nama: "",
      email: "",
      tempatLahir: "",
      tanggalLahir: "",
      alamat: "",
      noTelp: "",
      noPunggung: "",
      posMain: "",
      foto: "/user.jpg",
      keyFoto: "/user.jpg",
      kartuPelajar: "/dokumen.jpg",
      keyKartuPelajar: "/dokumen.jpg",
      statement: "/dokumen.jpg",
      keyStatement: "/dokumen.jpg",
      statusVerif: "Belum Terverifikasi",
    },
    where: { id },
  });
  revalidatePath("/");
  return { message: "success" };
};
