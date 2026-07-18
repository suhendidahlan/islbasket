"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataPertandinganById } from "./data";
import { getDataKompetisiById } from "../../competition/data";
import { getDataRegionalById } from "../../competition/regional/data";
import { getDataNoTandingById } from "../../competition/nomorTanding/data";
import { getDataHariById } from "../../competition/hari/data";
import { getDataBabakById } from "../../competition/babak/data";
import { getDataTeamById } from "../../teams/data";
import { getDataVenueById } from "../../competition/venue/data";

//SCHEMA

const UploadSchema = z.object({
  idKompetisi: z.string().min(1),
  idRegional: z.string().min(1),
  idNomorTanding: z.string().min(1),
  idHari: z.string().min(1),
  idBabak: z.string().min(1),
  idVenue: z.string().min(1),
  // tanggal: z.string().min(1),
  pukul: z.string().min(1),
  idTeamA: z.string().min(1),
  idTeamB: z.string().min(1),
});

const EditSchema = z.object({
  idNomorTanding: z.string().min(1),
  idVenue: z.string().min(1),
  tanggal: z.string().min(1),
  pukul: z.string().min(1),
  idTeamA: z.string().min(1),
  idTeamB: z.string().min(1),
  statusTiket: z.string().min(1),
  head: z.string().min(1),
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
    idHari,
    idBabak,
    idVenue,
    pukul,
    idTeamA,
    idTeamB,
  } = validatedFields.data;

  const kompetisi = await getDataKompetisiById(idKompetisi);
  const regional = await getDataRegionalById(idRegional);
  const nomorTanding = await getDataNoTandingById(idNomorTanding);
  const hari = await getDataHariById(idHari);
  const babak = await getDataBabakById(idBabak);
  const venue = await getDataVenueById(idVenue);
  const timA = await getDataTeamById(idTeamA);
  const timB = await getDataTeamById(idTeamB);

  try {
    await prisma.pertandingan.create({
      data: {
        idKompetisi,
        idRegional,
        idNomorTanding,
        idHari,
        idBabak,
        idVenue,
        kompetisi: kompetisi ? kompetisi.title : "no data",
        regional: regional ? regional.title : "no data",
        nomorTanding: nomorTanding ? nomorTanding.title : "no data",
        hariKe: hari ? hari.title : "no data",
        babak: babak ? babak.title : "no data",
        tanggal: hari ? hari.title : "no data",
        pukul,
        venue: venue ? venue.title : "no data",
        idTeamA,
        idTeamB,
        logoA: timA ? timA.logo : "/user.jpg",
        logoB: timB ? timB.logo : "/user.jpg",
        timA: timA ? timA.namaSekolah : "no data",
        timB: timB ? timB.namaSekolah : "no data",
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/matches/game/${idNomorTanding}`);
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

  const data = await getDataPertandinganById(id);
  if (!data) return { message: "No Data Found" };

  const {
    idNomorTanding,
    idVenue,
    tanggal,
    pukul,
    idTeamA,
    idTeamB,
    statusTiket,
    head,
  } = validatedFields.data;
  const timA = await getDataTeamById(idTeamA);
  const timB = await getDataTeamById(idTeamB);
  const Head = head === "close" || null ? false : true;
  const venue = await getDataVenueById(idVenue);
  try {
    await prisma.pertandingan.update({
      data: {
        idVenue,
        tanggal,
        pukul,
        venue: venue ? venue.title : data.venue,
        idTeamA,
        idTeamB,
        logoA: timA ? timA.logo : "/user.jpg",
        logoB: timB ? timB.logo : "/user.jpg",
        timA: timA ? timA.namaSekolah : "no data",
        timB: timB ? timB.namaSekolah : "no data",
        statusTiket,
        head: Head,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/matches/game/${idNomorTanding}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataPertandinganById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.pertandingan.delete({
      where: { id },
    });
    await prisma.scorer.deleteMany({
      where: { idPertandingan: id },
    });
    await prisma.bobol.deleteMany({
      where: { idPertandingan: id },
    });
    await prisma.yellowCard.deleteMany({
      where: { idPertandingan: id },
    });
    await prisma.redCard.deleteMany({
      where: { idPertandingan: id },
    });
    await prisma.fouls.deleteMany({
      where: { idPertandingan: id },
    });
    await prisma.poin.deleteMany({
      where: { idPertandingan: id },
    });
    await prisma.headToHead.deleteMany({
      where: { idPertandingan: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
