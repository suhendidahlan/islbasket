"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataSeatById } from "@/components/dashboard/ticket/seat/data";

export const linkToIdTicket = async (id: string) => {
  redirect(`/ticket/${id}`);
};
