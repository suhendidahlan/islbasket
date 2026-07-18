"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataPertandinganById } from "../game/data";
import { getDataKompetisiById } from "../../competition/data";
import { getDataRegionalById } from "../../competition/regional/data";
import { getDataNoTandingById } from "../../competition/nomorTanding/data";
import { getDataPemainById } from "../../pemain/data";
import { getDataTeamById } from "../../teams/data";
import {
  getDataBobolById,
  getDataFoulsById,
  getDataRedCardById,
  getDataScorerById,
  getDataYellowCardById,
} from "./data";

//SCHEMA

const UploadSchema = z.object({
  idPertandingan: z.string().min(1),
  idPemain: z.string().min(1),
  idTeamA: z.string().min(1),
  idTeamB: z.string().min(1),
  menit: z.string().min(1),
  option: z.string().min(1),
});

const EditStatsSchema = z.object({
  scoreA: z.string().min(1),
  scoreB: z.string().min(1),
  ballPossA: z.coerce.number(),
  ballPossB: z.coerce.number(),
  shootA: z.coerce.number(),
  shootB: z.coerce.number(),
  shootOnGoalA: z.coerce.number(),
  shootOnGoalB: z.coerce.number(),
  catatan: z.string().min(1),
});

const DeleteSchema = z.object({
  idTeamA: z.string().min(1),
  idTeamB: z.string().min(1),
});

//SCORER + YELLOW CARD + RED CARD

// UPDATE STATS MATCH

export const updateData = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditStatsSchema.safeParse(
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
    scoreA,
    scoreB,
    ballPossA,
    ballPossB,
    shootA,
    shootB,
    shootOnGoalA,
    shootOnGoalB,
    catatan,
  } = validatedFields.data;

  let status: string;
  let statusTiket;
  if (scoreA === "-" || scoreB === "-") {
    status = "scheduled";
    statusTiket = "on";
  } else {
    status = "completed";
    statusTiket = "off";
  }

  try {
    await prisma.pertandingan.update({
      data: {
        scoreA,
        scoreB,
        ballPossA,
        ballPossB,
        shootA,
        shootB,
        shootOnGoalA,
        shootOnGoalB,
        catatan,
        statusPertandingan: status,
        statusTiket,
      },
      where: { id },
    });
    revalidatePath("/");
    return { message: "success" };
  } catch (error) {
    return { message: "Failed to update data" };
  }
};

// DELETE SCORER

export const deleteDataScorer = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = DeleteSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataScorerById(id);
  if (!data) return { message: "No Data Found" };
  const pertandingan = await getDataPertandinganById(data.idPertandingan);
  if (!pertandingan) return { message: "No Data Found" };

  try {
    await prisma.scorer.delete({
      where: { id },
    });
    await prisma.bobol.delete({
      where: { idScorer: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};

// DELETE YELLOW CARD

export const deleteDataYellowCard = async (id: string) => {
  const data = await getDataYellowCardById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.yellowCard.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};

// DELETE RED CARD

export const deleteDataRedCard = async (id: string) => {
  const data = await getDataRedCardById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.redCard.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};

// DELETE FOULS

export const deleteDataFouls = async (id: string) => {
  const data = await getDataFoulsById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.fouls.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
