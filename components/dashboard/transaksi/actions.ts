"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

//SCHEMA

const EditSchema = z.object({
  kode: z.string().min(1),
  link: z.string().min(1),
});

//DELETE

//Delete Image

export const deleteDataTransaksi = async (id: string) => {
  try {
    await prisma.transaksi.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
