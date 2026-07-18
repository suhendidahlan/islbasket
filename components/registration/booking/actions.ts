"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataBookingRegisById } from "./data";
import { getDataNoTandingById } from "@/components/dashboard/competition/nomorTanding/data";
import { getDataTeamById } from "@/components/dashboard/teams/data";

//SCHEMA

const UploadSchema = z.object({
  status: z.string().min(1),
  idTeam: z.string().min(1),
  nama: z.string().min(1),
  noTelp: z.string().min(1),
  jabatan: z.string().min(1),
});

const UploadSchemaNon = z.object({
  idNomorTanding: z.string().min(1),
  nama: z.string().min(1),
  sekolah: z.string().min(1),
  noTelp: z.string().min(1),
  jabatan: z.string().min(1),
  statusUndangan: z.string().min(1),
});

const EditSchema = z.object({
  idNomorTanding: z.string().min(1),
  namaSekolah: z.string().min(1),
  namaTim: z.string().min(1),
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

  const { status, idTeam, nama, noTelp, jabatan } = validatedFields.data;

  const team = await getDataTeamById(idTeam);
  if (!team) return { message: "No Data Found" };

  try {
    await prisma.bookingRegis.create({
      data: {
        idKompetisi: team.idKompetisi,
        idRegional: team.idRegional,
        idNomorTanding: team.idNomorTanding,
        idTeamUndangan: team.id,
        timSekolah: team.namaSekolah,
        nama,
        noTelp,
        jabatan,
        statusUndangan: status,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/registration/booking/success`);
};

export const storeDataNon = async (prevState: unknown, formData: FormData) => {
  const validatedFields = UploadSchemaNon.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idNomorTanding, nama, sekolah, noTelp, jabatan, statusUndangan } =
    validatedFields.data;

  const tanding = await getDataNoTandingById(idNomorTanding);
  if (!tanding) return { message: "No Data Found" };

  try {
    await prisma.bookingRegis.create({
      data: {
        idKompetisi: tanding.idKompetisi,
        idRegional: tanding.idRegional,
        idNomorTanding,
        idTeamUndangan: sekolah,
        timSekolah: sekolah,
        nama,
        noTelp,
        jabatan,
        statusUndangan,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/registration/booking/success`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataBookingRegisById(id);
  if (!data) return { message: "No data found" };

  try {
    await prisma.bookingRegis.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
