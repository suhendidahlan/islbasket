"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataKompetisiById } from "./data";
import { getDataTeamsByIdKompetisi } from "../teams/data";
import { getDataPemainByIdKompetisi } from "../pemain/data";
import { getDataVenueByIdKompetisi } from "./venue/data";
import { getDataVenueTiketByIdKompetisi } from "../ticket/venue/data";
import { getDataNoTandingByIdKompetisi } from "./nomorTanding/data";
import {
  createFileEvent,
  deleteFileDok,
  deleteFileEvent,
} from "@/lib/s3client/s3client";
import { getDataRegionalByIdKompetisi } from "./regional/data";
import {
  imageDok,
  kategoriRegional,
  nomorTanding,
  pemain,
  pemainDok,
  referee,
  team,
  vendorDok,
  venue,
  venueTiket,
} from "@prisma/client";
import { getDataRefereeByIdKompetisi } from "../referee/data";

//SCHEMA

const UploadSchema = z.object({
  title: z.string().min(1),
  subTitle: z.string().min(1),
  deskripsi: z.string().min(1),
  logo: z
    .any()
    .refine((file) => file.size > 0, { message: "Image is required!" })
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    }),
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
  subTitle: z.string().min(1),
  deskripsi: z.string().min(1),
  logo: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  poster: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  isActivePoster: z.string().min(1),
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

  const { logo, poster, title, subTitle, deskripsi } = validatedFields.data;
  let imagePath1;
  const mathLogo = Math.random().toString(32).slice(6);
  const keyLogo = mathLogo + logo.name;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const url = `${process.env.FILE_ENDPOINT_EVENT}`;
  if (logo) {
    const file = {
      file: logo,
      key: keyLogo,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${url}/${bucket}/${keyLogo}`;
    imagePath1 = fileUrl;
  } else {
    imagePath1 = "";
  }

  let imagePath2;
  const mathPoster = Math.random().toString(32).slice(6);
  const keyPoster = mathPoster + poster.name;
  if (poster) {
    const file = {
      file: poster,
      key: keyPoster,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${url}/${bucket}/${keyPoster}`;
    imagePath2 = fileUrl;
  } else {
    imagePath2 = "";
  }

  try {
    await prisma.kompetisi.create({
      data: {
        title,
        subTitle,
        deskripsi,
        logo: imagePath1,
        keyLogo,
        poster: imagePath2,
        keyPoster,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect("/dashboard/competition");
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

  const data = await getDataKompetisiById(id);
  if (!data) return { message: "No Data Found" };

  const { logo, poster, title, subTitle, deskripsi, isActivePoster } =
    validatedFields.data;

  let imagePath1;
  let keyLogo;
  const mathLogo = Math.random().toString(32).slice(6);
  const key1 = mathLogo + logo.name;
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const url = `${process.env.FILE_ENDPOINT_EVENT}`;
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
    const fileUrl = `${url}/${bucket}/${key1}`;
    imagePath1 = fileUrl;
    keyLogo = key1;
  }

  let imagePath2;
  let keyPoster;
  const mathPoster = Math.random().toString(32).slice(6);
  const key2 = mathPoster + poster.name;
  if (!poster || poster.size <= 0) {
    imagePath2 = data.poster;
    keyPoster = data.keyPoster;
  } else {
    const fileDel = {
      key: data.keyPoster,
      bucket,
    };
    await deleteFileEvent(fileDel);
    const file = {
      file: poster,
      key: key2,
      bucket,
    };
    await createFileEvent(file);
    const fileUrl = `${url}/${bucket}/${key2}`;
    imagePath2 = fileUrl;
    keyPoster = key2;
  }

  try {
    await prisma.kompetisi.update({
      data: {
        title,
        subTitle,
        deskripsi,
        logo: imagePath1,
        keyLogo,
        poster: imagePath2,
        keyPoster,
        isActivePoster,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect("/dashboard/competition");
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataKompetisiById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.FILE_BUCKET_EVENT}`;
  const fileDelLogo = {
    key: data.keyLogo,
    bucket,
  };
  await deleteFileEvent(fileDelLogo);
  const fileDelPoster = {
    key: data.keyPoster,
    bucket,
  };
  await deleteFileEvent(fileDelPoster);

  const regional = await getDataRegionalByIdKompetisi(id);
  if (!regional) return { message: "No data found" };
  regional.map(async (item: kategoriRegional) => {
    const fileDelReg = {
      key: item.keyPoster,
      bucket,
    };
    await deleteFileEvent(fileDelReg);
  });

  const noTanding = await getDataNoTandingByIdKompetisi(id);
  if (!noTanding) return { message: "No data found" };
  noTanding.map(async (item: nomorTanding) => {
    const fileDel = {
      key: item.keyPosterTiket,
      bucket,
    };
    await deleteFileEvent(fileDel);
  });

  const venue = await getDataVenueByIdKompetisi(id);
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

  const venueTiket = await getDataVenueTiketByIdKompetisi(id);
  if (!venueTiket) return { message: "No data found" };
  venueTiket.map(async (item: venueTiket) => {
    const fileDelGambar = {
      key: item.keyGambar,
      bucket,
    };
    await deleteFileEvent(fileDelGambar);
  });

  const teams = await getDataTeamsByIdKompetisi(id);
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

  const pemains = await getDataPemainByIdKompetisi(id);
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

  const referee = await getDataRefereeByIdKompetisi(id);
  if (!referee) return { message: "No data found" };
  referee.map(async (item: referee) => {
    const fileDelFoto = {
      key: item.keyFoto,
      bucket,
    };
    await deleteFileEvent(fileDelFoto);
  });

  const vendorDok = await prisma.vendorDok.findMany({
    where: { idKompetisi: id },
  });
  if (!vendorDok) return { message: "No data found" };
  const bucketDok = `${process.env.FILE_BUCKET_DOK}`;
  vendorDok.map(async (item: vendorDok) => {
    const fileDelFoto = {
      key: item.keyLogo,
      bucket: bucketDok,
    };
    await deleteFileDok(fileDelFoto);
  });

  const pemainDok = await prisma.pemainDok.findMany({
    where: { idKompetisi: id },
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
    where: { idKompetisi: id },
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
    await prisma.kompetisi.delete({
      where: { id },
    });
    await prisma.kategoriRegional.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.venue.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.nomorTanding.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.babak.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.groupStage.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.knockOut.deleteMany({
      where: { idKompetisi: id },
    });

    await prisma.bookingRegis.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.timUndangan.deleteMany({
      where: { idKompetisi: id },
    });

    await prisma.team.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.pemain.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.klasemen.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.gugurTeam.deleteMany({
      where: { idKompetisi: id },
    });

    await prisma.referee.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.matchRef.deleteMany({
      where: { idKompetisi: id },
    });

    await prisma.hariKe.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.pertandingan.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.scorer.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.fouls.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.bobol.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.yellowCard.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.redCard.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.poin.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.headToHead.deleteMany({
      where: { idKompetisi: id },
    });
    //
    await prisma.vendorDok.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.pemainDok.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.imageDok.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.cartDok.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.imageDokTrans.deleteMany({
      where: { idKompetisi: id },
    });
    //
    await prisma.venueTiket.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.kategoriTiket.deleteMany({
      where: { idKompetisi: id },
    });
    await prisma.nomorSeat.deleteMany({
      where: { idKompetisi: id },
    });
    //
    await prisma.ticket.deleteMany({
      where: { idKompetisi: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
