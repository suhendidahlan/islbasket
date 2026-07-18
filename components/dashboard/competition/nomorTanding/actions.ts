"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataNoTandingById } from "./data";
import { getDataTeamsByIdNomorTanding } from "../../teams/data";
import { getDataPemainByIdNomorTanding } from "../../pemain/data";
import { createFileEvent, deleteFileEvent } from "@/lib/s3client/s3client";
import { pemain, team } from "@prisma/client";

//SCHEMA

const UploadSchema = z.object({
  idKompetisi: z.string().min(1),
  idRegional: z.string().min(1),
  title: z.string().min(1),
  warna: z.string().min(1),
  textColor: z.string().min(1),
  posterTiket: z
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
  warna: z.string().min(1),
  textColor: z.string().min(1),
  posterTiket: z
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

  const { idKompetisi, idRegional, title, warna, textColor, posterTiket } =
    validatedFields.data;
  let imagePath1;
  const mathPosterTiket = Math.random().toString(32).slice(6);
  const key = mathPosterTiket + posterTiket.name;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const url = `${process.env.FILE_ENDPOINT_EVENT}`;
  if (posterTiket) {
    const file = {
      file: posterTiket,
      key: key,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${url}/${bucket}/${key}`;
    imagePath1 = fileUrl;
  } else {
    imagePath1 = "";
  }
  try {
    await prisma.nomorTanding.create({
      data: {
        idKompetisi,
        idRegional,
        title,
        warna,
        textColor,
        posterTiket: imagePath1,
        keyPosterTiket: key,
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

  const data = await getDataNoTandingById(id);
  if (!data) return { message: "No Data Found" };

  const { title, warna, textColor, posterTiket } = validatedFields.data;
  let imagePath1;
  let keyPoster;
  const math = Math.random().toString(32).slice(6);
  const key = math + posterTiket.name;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const url = `${process.env.FILE_ENDPOINT_EVENT}`;
  if (!posterTiket || posterTiket.size <= 0) {
    imagePath1 = data.posterTiket;
    keyPoster = data.keyPosterTiket;
  } else {
    const fileDel = {
      key: data.keyPosterTiket,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: posterTiket,
      key: key,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${url}/${bucket}/${key}`;
    imagePath1 = fileUrl;
    keyPoster = key;
  }
  try {
    await prisma.nomorTanding.update({
      data: {
        title,
        warna,
        textColor,
        posterTiket: imagePath1,
        keyPosterTiket: keyPoster,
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
  const data = await getDataNoTandingById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDel = {
    key: data.keyPosterTiket,
    bucket,
  };
  await deleteFileEvent(fileDel);

  const teams = await getDataTeamsByIdNomorTanding(id);
  if (!teams) return { message: "No data found" };
  teams.map(async (item: team) => {
    const fileDelLogo = {
      key: item.keyLogo,
      bucket,
    };
    await deleteFileEvent(fileDelLogo);
    const fileDelSuratPengantar = {
      key: item.keySuratPengantar,
      bucket,
    };
    await deleteFileEvent(fileDelSuratPengantar);
    const fileDelSuratIjin = {
      key: item.keySuratIjin,
      bucket,
    };
    await deleteFileEvent(fileDelSuratIjin);
    const fileDelSuratPernyataan = {
      key: item.keySuratPernyataan,
      bucket,
    };
    await deleteFileEvent(fileDelSuratPernyataan);
    const fileDelJersey = {
      key: item.keyJersey,
      bucket,
    };
    await deleteFileEvent(fileDelJersey);
  });

  const pemains = await getDataPemainByIdNomorTanding(id);
  if (!pemains) return { message: "No data found" };
  pemains.map(async (item: pemain) => {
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
    await prisma.nomorTanding.delete({
      where: { id },
    });

    await prisma.babak.deleteMany({
      where: { idNomorTanding: id },
    });
    await prisma.groupStage.deleteMany({
      where: { idNomorTanding: id },
    });
    await prisma.knockOut.deleteMany({
      where: { idNomorTanding: id },
    });

    await prisma.bookingRegis.deleteMany({
      where: { idNomorTanding: id },
    });
    await prisma.timUndangan.deleteMany({
      where: { idNomorTanding: id },
    });

    await prisma.team.deleteMany({
      where: { idNomorTanding: id },
    });
    await prisma.pemain.deleteMany({
      where: { idNomorTanding: id },
    });
    await prisma.klasemen.deleteMany({
      where: { idNomorTanding: id },
    });
    await prisma.gugurTeam.deleteMany({
      where: { idNomorTanding: id },
    });

    await prisma.pertandingan.deleteMany({
      where: { idNomorTanding: id },
    });
    await prisma.scorer.deleteMany({
      where: { idNomorTanding: id },
    });
    await prisma.fouls.deleteMany({
      where: { idNomorTanding: id },
    });
    await prisma.bobol.deleteMany({
      where: { idNomorTanding: id },
    });
    await prisma.yellowCard.deleteMany({
      where: { idNomorTanding: id },
    });
    await prisma.redCard.deleteMany({
      where: { idNomorTanding: id },
    });
    await prisma.poin.deleteMany({
      where: { idNomorTanding: id },
    });
    await prisma.headToHead.deleteMany({
      where: { idNomorTanding: id },
    });
    //

    //
    await prisma.kategoriTiket.deleteMany({
      where: { idNomorTanding: id },
    });
    await prisma.nomorSeat.deleteMany({
      where: { idNomorTanding: id },
    });
    //
    await prisma.ticket.deleteMany({
      where: { idNomorTanding: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
