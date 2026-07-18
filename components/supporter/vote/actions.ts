"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getDataNilaiSupById } from "@/components/dashboard/supporter/team/data";
import { getDataUserById } from "@/components/user/data";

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

export const storeDataPVote = async (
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

  const team = await getDataNilaiSupById(vote);
  if (!team) return { message: "No Data Found" };

  if (idVote) {
    try {
      await prisma.pVote.update({
        data: {
          idKompetisi: team.idKompetisi,
          idBabak: team.idBabak,
          idUser,
          email: user.email,
          nama: user.name,
          idTeam: team.id,
          tim: team.namaTim,
          sekolah: team.sekolah,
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
      await prisma.pVote.create({
        data: {
          idKompetisi: team.idKompetisi,
          idBabak: team.idBabak,
          idUser,
          email: user.email,
          nama: user.name,
          idTeam: team.id,
          tim: team.namaTim,
          sekolah: team.sekolah,
        },
      });
    } catch (error) {
      return { message: "Failed to create data" };
    }
    return { message: "success" };
  }
};

// K-VOTE

export const storeDataKVote = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = UploadSchemaKVote.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idKompetisi, idBabak, idVote, idUser, pilihan1, pilihan2, pilihan3 } =
    validatedFields.data;

  const user = await getDataUserById(idUser);
  if (!user) return { message: "no data" };

  const team1 = await getDataNilaiSupById(pilihan1);
  const team2 = await getDataNilaiSupById(pilihan2);
  const team3 = await getDataNilaiSupById(pilihan3);

  if (idVote) {
    try {
      await prisma.kVote.update({
        data: {
          idKompetisi,
          idBabak,
          idUser,
          email: user.email,
          nama: user.name,
          idTeamA: team1 ? team1.id : "",
          timA: team1 ? team1.namaTim : "",
          sekolahA: team1 ? team1.sekolah : "",

          idTeamB: team2 ? team2.id : "",
          timB: team2 ? team2.namaTim : "",
          sekolahB: team2 ? team2.sekolah : "",

          idTeamC: team3 ? team3.id : "",
          timC: team3 ? team3.namaTim : "",
          sekolahC: team3 ? team3.sekolah : "",
        },
        where: {
          id: idVote,
        },
      });
    } catch (error) {
      return { message: "failed" };
    }
    return { message: "success" };
  } else {
    try {
      await prisma.kVote.create({
        data: {
          idKompetisi,
          idBabak,
          idUser,
          email: user.email,
          nama: user.name,
          idTeamA: team1 ? team1.id : "",
          timA: team1 ? team1.namaTim : "",
          sekolahA: team1 ? team1.sekolah : "",

          idTeamB: team2 ? team2.id : "",
          timB: team2 ? team2.namaTim : "",
          sekolahB: team2 ? team2.sekolah : "",

          idTeamC: team3 ? team3.id : "",
          timC: team3 ? team3.namaTim : "",
          sekolahC: team3 ? team3.sekolah : "",
        },
      });
    } catch (error) {
      return { message: "failed" };
    }
    return { message: "success" };
  }
};
