"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataNilaiSupById } from "@/components/dashboard/supporter/team/data";
import { getDataUserById } from "@/components/user/data";
import { getDataTeamDanceById } from "@/components/dashboard/dance/team/data";

//SCHEMA

const UploadSchemaPVote = z.object({
  idUser: z.string().min(1),
  idVote: z.string(),
  vote: z.string().min(1),
});

const UploadSchemaKVote = z.object({
  idKompetisi: z.string().min(1),
  idBabak: z.string().min(1),
  idUser: z.string().min(1),
  idVote: z.string(),
  pilihan1: z.string(),
  pilihan2: z.string(),
  pilihan3: z.string(),
});

//STORE

export const storeDataDanceVote = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = UploadSchemaPVote.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idUser, idVote, vote } = validatedFields.data;

  const user = await getDataUserById(idUser);
  if (!user) return { message: "No Data Found" };

  const team = await getDataTeamDanceById(vote);
  if (!team) return { message: "No Data Found" };

  if (idVote) {
    try {
      await prisma.danceVote.update({
        data: {
          idKompetisi: team.idKompetisi,
          idBabak: team.idBabak,
          idUser,
          email: user.email,
          nama: user.name,
          idTeam: team.id,
          tim: team.namaTim,
          sekolah: team.namaSekolah,
        },
        where: {
          id: idVote,
        },
      });
    } catch (error) {
      return { message: "Failed to create data" };
    }
    return { message: "success" };
  } else {
    try {
      await prisma.danceVote.create({
        data: {
          idKompetisi: team.idKompetisi,
          idBabak: team.idBabak,
          idUser,
          email: user.email,
          nama: user.name,
          idTeam: team.id,
          tim: team.namaTim,
          sekolah: team.namaSekolah,
        },
      });
    } catch (error) {
      return { message: "Failed to create data" };
    }
    return { message: "success" };
  }
};
