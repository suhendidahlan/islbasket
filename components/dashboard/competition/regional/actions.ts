"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataRegionalById } from "./data";
import { getDataTeamsByIdRegional } from "../../teams/data";
import { getDataPemainByIdRegional } from "../../pemain/data";
import { getDataVenueByIdRegional } from "../venue/data";
import { getDataVenueTiketByIdRegional } from "../../ticket/venue/data";
import { getDataNoTandingByIdRegional } from "../nomorTanding/data";
import {
  createFileEvent,
  deleteFileDok,
  deleteFileEvent,
} from "@/lib/s3client/s3client";
import { getDataRefereeByIdRegional } from "../../referee/data";
import {
  imageDok,
  nomorTanding,
  pemain,
  pemainDok,
  referee,
  team,
  vendorDok,
  venue,
  venueTiket,
} from "@prisma/client";

//SCHEMA

const UploadSchema = z.object({
  idKompetisi: z.string().min(1),
  title: z.string().min(1),
  poster: z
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
  isActive: z.string().min(1),
  isVote: z.string().min(1),
  poster: z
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

  const { idKompetisi, title, poster } = validatedFields.data;
  let imagePath1;
  const mathPoster = Math.random().toString(32).slice(6);
  const keyPoster = mathPoster + poster.name;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const url = `${process.env.FILE_ENDPOINT_EVENT}`;
  if (poster) {
    const file = {
      file: poster,
      key: keyPoster,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${url}/${bucket}/${keyPoster}`;
    imagePath1 = fileUrl;
  } else {
    imagePath1 = "";
  }
  try {
    await prisma.kategoriRegional.create({
      data: { idKompetisi, title, poster: imagePath1, keyPoster },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/competition/regional/${idKompetisi}`);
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

  const data = await getDataRegionalById(id);
  if (!data) return { message: "No Data Found" };

  const { title, isActive, isVote, poster } = validatedFields.data;
  let imagePath1;
  let keyPoster;
  const mathPoster = Math.random().toString(32).slice(6);
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const url = `${process.env.FILE_ENDPOINT_EVENT}`;
  const key1 = mathPoster + poster.name;
  if (!poster || poster.size <= 0) {
    imagePath1 = data.poster;
    keyPoster = data.keyPoster;
  } else {
    const fileDel = {
      key: data.keyPoster,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: poster,
      key: key1,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${url}/${bucket}/${key1}`;
    imagePath1 = fileUrl;
    keyPoster = key1;
  }
  let aktif;
  if (isActive === "on") {
    aktif = true;
  } else if (isActive === "off") {
    aktif = false;
  } else {
    aktif = data.isActive;
  }
  let vote;
  if (isVote === "on") {
    vote = true;
  } else if (isVote === "off") {
    vote = false;
  } else {
    vote = data.isVote;
  }
  try {
    await prisma.kategoriRegional.update({
      data: {
        title,
        isActive: aktif,
        isVote: vote,
        poster: imagePath1,
        keyPoster,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/competition/regional/${data.idKompetisi}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataRegionalById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;

  const fileDelPoster = {
    key: data.keyPoster,
    bucket,
  };
  await deleteFileEvent(fileDelPoster);

  const noTanding = await getDataNoTandingByIdRegional(id);
  if (!noTanding) return { message: "No data found" };
  noTanding.map(async (item: nomorTanding) => {
    const fileDel = {
      key: item.keyPosterTiket,
      bucket,
    };
    await deleteFileEvent(fileDel);
  });

  const venue = await getDataVenueByIdRegional(id);
  if (!venue) return { message: "No data found" };
  venue.map(async (item: venue) => {
    const fileDelGambar1 = {
      key: item.keyGambar1,
      bucket,
    };
    await deleteFileEvent(fileDelGambar1);
    const fileDelGambar2 = {
      key: item.keyGambar2,
      bucket,
    };
    await deleteFileEvent(fileDelGambar2);
    const fileDelGambar3 = {
      key: item.keyGambar3,
      bucket,
    };
    await deleteFileEvent(fileDelGambar3);
  });

  const venueTiket = await getDataVenueTiketByIdRegional(id);
  if (!venueTiket) return { message: "No data found" };
  venueTiket.map(async (item: venueTiket) => {
    const fileDelGambar = {
      key: item.keyGambar,
      bucket,
    };
    await deleteFileEvent(fileDelGambar);
  });

  const teams = await getDataTeamsByIdRegional(id);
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

  const pemains = await getDataPemainByIdRegional(id);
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

  const referee = await getDataRefereeByIdRegional(id);
  if (!referee) return { message: "No data found" };
  referee.map(async (item: referee) => {
    const fileDelFoto = {
      key: item.keyFoto,
      bucket,
    };
    await deleteFileEvent(fileDelFoto);
  });

  const vendorDok = await prisma.vendorDok.findMany({
    where: { idRegional: id },
  });
  if (!vendorDok) return { message: "No data found" };
  const bucketDok = `${process.env.FILE_BUCKET_EVENT}`;
  vendorDok.map(async (item: vendorDok) => {
    const fileDelFoto = {
      key: item.keyLogo,
      bucket: bucketDok,
    };
    await deleteFileDok(fileDelFoto);
  });

  const pemainDok = await prisma.pemainDok.findMany({
    where: { idRegional: id },
  });
  if (!pemainDok) return { message: "No data found" };
  pemainDok.map(async (item: pemainDok) => {
    const fileDelFoto = {
      key: item.keyFoto,
      bucket: bucketDok,
    };
    await deleteFileDok(fileDelFoto);
  });

  const imageDok = await prisma.imageDok.findMany({
    where: { idRegional: id },
  });
  if (!imageDok) return { message: "No data found" };
  imageDok.map(async (item: imageDok) => {
    const fileDelFoto = {
      key: item.keyGambar,
      bucket: bucketDok,
    };
    await deleteFileDok(fileDelFoto);
  });

  try {
    await prisma.kategoriRegional.delete({
      where: { id },
    });

    await prisma.venue.deleteMany({
      where: { idRegional: id },
    });
    await prisma.nomorTanding.deleteMany({
      where: { idRegional: id },
    });
    await prisma.babak.deleteMany({
      where: { idRegional: id },
    });
    await prisma.groupStage.deleteMany({
      where: { idRegional: id },
    });
    await prisma.knockOut.deleteMany({
      where: { idRegional: id },
    });

    await prisma.bookingRegis.deleteMany({
      where: { idRegional: id },
    });
    await prisma.timUndangan.deleteMany({
      where: { idRegional: id },
    });

    await prisma.team.deleteMany({
      where: { idRegional: id },
    });
    await prisma.pemain.deleteMany({
      where: { idRegional: id },
    });
    await prisma.klasemen.deleteMany({
      where: { idRegional: id },
    });
    await prisma.gugurTeam.deleteMany({
      where: { idRegional: id },
    });

    await prisma.referee.deleteMany({
      where: { idRegional: id },
    });
    await prisma.matchRef.deleteMany({
      where: { idRegional: id },
    });

    await prisma.hariKe.deleteMany({
      where: { idRegional: id },
    });
    await prisma.pertandingan.deleteMany({
      where: { idRegional: id },
    });
    await prisma.scorer.deleteMany({
      where: { idRegional: id },
    });
    await prisma.fouls.deleteMany({
      where: { idRegional: id },
    });
    await prisma.bobol.deleteMany({
      where: { idRegional: id },
    });
    await prisma.yellowCard.deleteMany({
      where: { idRegional: id },
    });
    await prisma.redCard.deleteMany({
      where: { idRegional: id },
    });
    await prisma.poin.deleteMany({
      where: { idRegional: id },
    });
    await prisma.headToHead.deleteMany({
      where: { idRegional: id },
    });
    //
    await prisma.vendorDok.deleteMany({
      where: { idRegional: id },
    });
    await prisma.pemainDok.deleteMany({
      where: { idRegional: id },
    });
    await prisma.imageDok.deleteMany({
      where: { idRegional: id },
    });
    await prisma.cartDok.deleteMany({
      where: { idRegional: id },
    });
    await prisma.imageDokTrans.deleteMany({
      where: { idRegional: id },
    });
    //
    await prisma.venueTiket.deleteMany({
      where: { idRegional: id },
    });
    await prisma.kategoriTiket.deleteMany({
      where: { idRegional: id },
    });
    await prisma.nomorSeat.deleteMany({
      where: { idRegional: id },
    });
    //
    await prisma.ticket.deleteMany({
      where: { idRegional: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
