"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataGugurTeamtById } from "./data";
import { knockOut } from "@prisma/client";
import { getDataKnockOutById } from "../data";
import { getDataTeamById } from "@/components/dashboard/teams/data";

//SCHEMA

const UploadSchema = z.object({
  idKnockOut: z.string().min(1),
  jumlah: z.coerce.number(),
});

const EditSchema = z.object({
  idKnockOut: z.string().min(1),
  idTeam: z.string().min(1),
  title: z.string().min(1),
  tanggal: z.string().min(1),
  pukul: z.string().min(1),
  venue: z.string().min(1),
  head: z.string().min(1),
  status: z.string().min(1),
  win: z.string().min(1),
  score: z.string().min(1),
  stats: z.string().min(1),
});

//STORE

export const storeData = async (prevState: unknown, formData: FormData) => {
  const validatedFields = UploadSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idKnockOut, jumlah } = validatedFields.data;

  const knock: any = await getDataKnockOutById(idKnockOut);
  if (!knock) return { message: "No Data Found" };
  const teams = Array.from({ length: jumlah }).map((item, no) => ({
    idKompetisi: knock.idKompetisi,
    idRegional: knock.idRegional,
    idNomorTanding: knock.idNomorTanding,
    idBabak: knock.idBabak,
    idKnockOut,
    idTeam: "-",
    title: "-",
    namaSekolah: "-",
    namaTim: "-",
    logo: "/user.jpg",
    tanggal: "-",
    pukul: "-",
    venue: "-",
    head: "off",
    status: "-",
    win: "-",
    score: "-",
  }));
  try {
    await prisma.gugurTeam.createMany({ data: teams });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
};

//EDIT

//Update Image

export const updateData = async (
  id: string,
  prevState: unknown,
  formData: FormData
) => {
  const validatedFields = EditSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataGugurTeamtById(id);
  if (!data) return { message: "No Data Found" };

  const {
    idKnockOut,
    idTeam,
    title,
    tanggal,
    pukul,
    venue,
    head,
    status,
    win,
    score,
    stats,
  } = validatedFields.data;
  const team = await getDataTeamById(idTeam);
  if (!team) return { message: "No Data Found" };

  if (stats === "belum") {
    try {
      await prisma.gugurTeam.update({
        data: {
          idTeam,
          namaSekolah: "-",
          namaTim: "-",
          logo: "/user.jpg",
          title,
          tanggal,
          pukul,
          venue,
          head,
          status,
          win,
          score,
        },
        where: { id },
      });
    } catch (error) {
      return { message: "Failed to update data" };
    }
  } else {
    try {
      await prisma.gugurTeam.update({
        data: {
          idTeam,
          namaSekolah: team.namaSekolah,
          namaTim: team.namaTim || "",
          logo: team.logo,
          title,
          tanggal,
          pukul,
          venue,
          head,
          status,
          win,
          score,
        },
        where: { id },
      });
    } catch (error) {
      return { message: "Failed to update data" };
    }
  }
  revalidatePath("/");
  redirect(`/dashboard/competition/knockOut/teams/${idKnockOut}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataGugurTeamtById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.gugurTeam.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
