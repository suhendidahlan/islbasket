"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataTeamById } from "./data";
import { getDataPemainByIdTeam } from "../pemain/data";
import {
  createFileEvent,
  createFileEventPrivate,
  deleteFileEvent,
} from "@/lib/s3client/s3client";

//SCHEMA

const UploadSchema = z.object({
  idKompetisi: z.string().min(1),
  idRegional: z.string().min(1),
  idNomorTanding: z.string().min(1),
  nomorTanding: z.string().min(1),
  kodeAkses: z.string().min(1),
  namaSekolah: z.string().min(1),
  logo: z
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
  kodeAkses: z.string().min(1),
  namaSekolah: z.string().min(1),
  logo: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  suratPengantar: z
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
  admJumlah: z.coerce.number(),
  bayarJumlah: z.coerce.number(),
  statusBayar: z.string().min(1),
  suratIjin: z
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
  suratPernyataan: z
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
  jersey: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  statusVerif: z.string().min(1),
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
    idKompetisi,
    idRegional,
    idNomorTanding,
    nomorTanding,
    kodeAkses,
    namaSekolah,
    logo,
  } = validatedFields.data;

  let imagePath1;
  const math1 = Math.random().toString(32).slice(6);
  const key1 = math1 + logo.name;

  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  if (logo) {
    const file = {
      file: logo,
      key: key1,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key1}`;
    imagePath1 = fileUrl;
  } else {
    imagePath1 = "";
  }

  try {
    await prisma.team.create({
      data: {
        idKompetisi,
        idRegional,
        idNomorTanding,
        nomorTanding,
        kodeAkses,
        namaSekolah,
        logo: imagePath1,
        keyLogo: key1,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/teams/listTeam/${idNomorTanding}`);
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

  const data = await getDataTeamById(id);
  if (!data) return { message: "No Data Found" };

  const {
    kodeAkses,
    namaSekolah,
    logo,
    suratPengantar,
    admJumlah,
    bayarJumlah,
    statusBayar,
    suratIjin,
    suratPernyataan,
    jersey,
    statusVerif,
  } = validatedFields.data;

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

  let imagePath2;
  let keyPengantar;
  const math2 = Math.random().toString(32).slice(6);
  const key2 = math2 + suratPengantar.name;
  if (!suratPengantar || suratPengantar.size <= 0) {
    imagePath2 = data.suratPengantar;
    keyPengantar = data.keySuratPengantar;
  } else {
    const fileDel = {
      key: data.keySuratPengantar,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: suratPengantar,
      key: key2,
      bucket,
    };
    await createFileEventPrivate(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key2}`;
    imagePath2 = fileUrl;
    keyPengantar = key2;
  }

  let imagePath3;
  let keySuratIjin;
  const math3 = Math.random().toString(32).slice(6);
  const key3 = math3 + suratIjin.name;
  if (!suratIjin || suratIjin.size <= 0) {
    imagePath3 = data.suratIjin;
    keySuratIjin = data.keySuratIjin;
  } else {
    const fileDel = {
      key: data.keySuratIjin,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: suratIjin,
      key: key3,
      bucket,
    };
    await createFileEventPrivate(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key3}`;
    imagePath3 = fileUrl;
    keySuratIjin = key3;
  }

  let imagePath4;
  let keySuratPernyataan;
  const math4 = Math.random().toString(32).slice(6);
  const key4 = math4 + suratPernyataan.name;
  if (!suratPernyataan || suratPernyataan.size <= 0) {
    imagePath4 = data.suratPernyataan;
    keySuratPernyataan = data.keySuratPernyataan;
  } else {
    const fileDel = {
      key: data.keySuratPernyataan,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: suratPernyataan,
      key: key4,
      bucket,
    };
    await createFileEventPrivate(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key4}`;
    imagePath4 = fileUrl;
    keySuratPernyataan = key4;
  }

  let imagePath5;
  let keyJersey;
  const math5 = Math.random().toString(32).slice(6);
  const key5 = math5 + jersey.name;
  if (!jersey || jersey.size <= 0) {
    imagePath5 = data.jersey;
    keyJersey = data.keyJersey;
  } else {
    const fileDel = {
      key: data.keyJersey,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: jersey,
      key: key5,
      bucket,
    };
    await createFileEventPrivate(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key5}`;
    imagePath5 = fileUrl;
    keyJersey = key5;
  }

  try {
    await prisma.team.update({
      data: {
        kodeAkses,
        namaSekolah,
        logo: imagePath1,
        keyLogo,
        suratPengantar: imagePath2,
        keySuratPengantar: keyPengantar,
        admJumlah,
        bayarJumlah,
        statusBayar,
        suratIjin: imagePath3,
        keySuratIjin,
        suratPernyataan: imagePath4,
        keySuratPernyataan,
        jersey: imagePath5,
        keyJersey,
        statusVerif,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/teams/listTeam/${data.idNomorTanding}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataTeamById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDelLogo = {
    key: data.keyLogo,
    bucket,
  };
  await deleteFileEvent(fileDelLogo);
  const fileDelPengantar = {
    key: data.keySuratPengantar,
    bucket,
  };
  await deleteFileEvent(fileDelPengantar);
  const fileDelIjin = {
    key: data.keySuratIjin,
    bucket,
  };
  await deleteFileEvent(fileDelIjin);
  const fileDelPernyataan = {
    key: data.keySuratPernyataan,
    bucket,
  };
  await deleteFileEvent(fileDelPernyataan);
  const fileDelJersey = {
    key: data.keyJersey,
    bucket,
  };
  await deleteFileEvent(fileDelJersey);

  const pemains = await getDataPemainByIdTeam(id);
  if (!pemains) return { message: "No data found" };
  const delPemains = pemains.map(async (item: any) => {
    const fileDelFoto = {
      key: item.keyFoto,
      bucket,
    };
    await deleteFileEvent(fileDelFoto);
    const fileDelKartuPelajar = {
      key: item.keyKartuPelajar,
      bucket,
    };
    await deleteFileEvent(fileDelKartuPelajar);
    const fileDelStatement = {
      key: item.keyStatement,
      bucket,
    };
    await deleteFileEvent(fileDelStatement);
  });

  try {
    await prisma.team.delete({
      where: { id },
    });
    await prisma.pemain.deleteMany({
      where: { idTeam: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};

//TEAM SCREENING

const EditSchemaScreening = z.object({
  namaTim: z.string().min(1),
  julukan: z.string().min(1),
  namaSuporter: z.string().min(1),
  alamat: z.string().min(1),
  suratIjin: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  suratPernyataan: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  jersey: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  statusVerif: z.string().min(1),
});

export const updateDataTeamScreening = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditSchemaScreening.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataTeamById(id);
  if (!data) return { message: "No Data Found" };

  const {
    namaTim,
    julukan,
    namaSuporter,
    alamat,
    suratIjin,
    suratPernyataan,
    jersey,
    statusVerif,
  } = validatedFields.data;

  let imagePath1;
  let keySuratIjin;
  const math1 = Math.random().toString(32).slice(6);
  const key1 = math1 + suratIjin.name;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  if (!suratIjin || suratIjin.size <= 0) {
    imagePath1 = data.suratIjin;
    keySuratIjin = data.keySuratIjin;
  } else {
    const fileDel = {
      key: data.keySuratIjin,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: suratIjin,
      key: key1,
      bucket,
    };
    await createFileEventPrivate(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key1}`;
    imagePath1 = fileUrl;
    keySuratIjin = key1;
  }

  let imagePath2;
  let keySuratPernyataan;
  const math2 = Math.random().toString(32).slice(6);
  const key2 = math2 + suratPernyataan.name;
  if (!suratPernyataan || suratPernyataan.size <= 0) {
    imagePath2 = data.suratPernyataan;
    keySuratPernyataan = data.keySuratPernyataan;
  } else {
    const fileDel = {
      key: data.keySuratPernyataan,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: suratPernyataan,
      key: key2,
      bucket,
    };
    await createFileEventPrivate(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key2}`;
    imagePath2 = fileUrl;
    keySuratPernyataan = key2;
  }

  let imagePath3;
  let keyJersey;
  const math3 = Math.random().toString(32).slice(6);
  const key3 = math3 + jersey.name;
  if (!jersey || jersey.size <= 0) {
    imagePath3 = data.jersey;
    keyJersey = data.keyJersey;
  } else {
    const fileDel = {
      key: data.keyJersey,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: jersey,
      key: key3,
      bucket,
    };
    await createFileEventPrivate(file);
    const fileUrl = `${process.env.FILE_ENDPOINT_EVENT}/${bucket}/${key3}`;
    imagePath3 = fileUrl;
    keyJersey = key3;
  }

  try {
    await prisma.team.update({
      data: {
        namaTim,
        julukan,
        namaSuporter,
        alamat,
        suratIjin: imagePath1,
        keySuratIjin,
        suratPernyataan: imagePath2,
        keySuratPernyataan,
        jersey: imagePath3,
        keyJersey,
        statusVerif,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  return { message: "success" };
};
