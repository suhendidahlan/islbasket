import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataBabakDance = async () => {
  try {
    const result = await prisma.babakDance.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBabakDanceById = async (id: string) => {
  try {
    const result = await prisma.babakDance.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBabakDanceByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.babakDance.findMany({
      where: { idKompetisi: id },
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBabakDanceFirstByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.babakDance.findFirst({
      where: { idKompetisi: id },
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
