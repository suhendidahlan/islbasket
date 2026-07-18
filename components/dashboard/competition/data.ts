"use server";
import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataKompetisi = async () => {
  try {
    const result = await prisma.kompetisi.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKompetisiById = async (id: string) => {
  try {
    const result = await prisma.kompetisi.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
