"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataGroupStageById } from "../competition/groupStage/data";
import { getDataTeamById } from "../teams/data";
import { getDataKlasemenById } from "./data";

//SCHEMA

const UploadSchema = z.object({
  idGroup: z.string().min(1),
  idTeam: z.string().min(1),
});

const EditSchema = z.object({
  main: z.coerce.number(),
  golMasuk: z.coerce.number(),
  golBobol: z.coerce.number(),
  poin: z.coerce.number(),
  akumulasiKartu: z.coerce.number(),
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

  const { idGroup, idTeam } = validatedFields.data;

  const group = await getDataGroupStageById(idGroup);
  if (!group) return { message: "No Data Found" };
  const team = await getDataTeamById(idTeam);
  if (!team) return { message: "No Data Found" };

  try {
    await prisma.klasemen.create({
      data: {
        idKompetisi: group.idKompetisi,
        idRegional: group.idRegional,
        idNomorTanding: group.idNomorTanding,
        idBabak: group.idBabak,
        idGroup: group.id,
        idTeam: team.id,
        nomorTanding: team.nomorTanding,
        group: group.title,
        namaSekolah: team.namaSekolah,
        namaTim: team.namaTim || "",
        logo: team.logo,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/competition/groupStage/klasemen?idGroup=${group.id}`);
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

  const data = await getDataKlasemenById(id);
  if (!data) return { message: "No Data Found" };

  const { main, golMasuk, golBobol, poin, akumulasiKartu } =
    validatedFields.data;

  const selisih = golMasuk - golBobol;
  try {
    await prisma.klasemen.update({
      data: {
        main,
        golMasuk,
        golBobol,
        golSelisih: selisih,
        poin,
        akumulasiKartu,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath(`/`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataKlasemenById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.klasemen.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
