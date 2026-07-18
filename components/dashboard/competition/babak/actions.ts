"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataBabakById } from "./data";
import { createFile, deleteFile } from "@/lib/s3client/s3client";

//SCHEMA

const UploadSchema = z.object({
  idKompetisi: z.string().min(1),
  idRegional: z.string().min(1),
  idNomorTanding: z.string().min(1),
  title: z.string().min(1),
  jenis: z.string().min(1),
});

const EditSchema = z.object({
  idKompetisi: z.string().min(1),
  idRegional: z.string().min(1),
  idNomorTanding: z.string().min(1),
  title: z.string().min(1),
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

  const { idKompetisi, idRegional, idNomorTanding, title, jenis } =
    validatedFields.data;

  try {
    await prisma.babak.create({
      data: {
        idKompetisi,
        idRegional,
        idNomorTanding,
        title,
        jenis,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/competition/babak/${idNomorTanding}`);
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

  const data = await getDataBabakById(id);
  if (!data) return { message: "No Data Found" };

  const { idKompetisi, idRegional, idNomorTanding, title } =
    validatedFields.data;

  try {
    await prisma.babak.update({
      data: {
        idKompetisi,
        idRegional,
        idNomorTanding,
        title,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/competition/babak/${idNomorTanding}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataBabakById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.babak.delete({
      where: { id },
    });

    await prisma.groupStage.deleteMany({
      where: { idBabak: id },
    });
    await prisma.knockOut.deleteMany({
      where: { idBabak: id },
    });

    await prisma.klasemen.deleteMany({
      where: { idBabak: id },
    });
    await prisma.gugurTeam.deleteMany({
      where: { idBabak: id },
    });

    await prisma.pertandingan.deleteMany({
      where: { idBabak: id },
    });
    //
    await prisma.scorer.deleteMany({
      where: { idBabak: id },
    });
    await prisma.fouls.deleteMany({
      where: { idBabak: id },
    });
    await prisma.bobol.deleteMany({
      where: { idBabak: id },
    });
    await prisma.yellowCard.deleteMany({
      where: { idBabak: id },
    });
    await prisma.redCard.deleteMany({
      where: { idBabak: id },
    });
    await prisma.poin.deleteMany({
      where: { idBabak: id },
    });
    await prisma.headToHead.deleteMany({
      where: { idBabak: id },
    });

    await prisma.kategoriTiket.deleteMany({
      where: { idBabak: id },
    });
    await prisma.nomorSeat.deleteMany({
      where: { idBabak: id },
    });
    //
    await prisma.ticket.deleteMany({
      where: { idBabak: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
