import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataBabakSup = async () => {
  try {
    const result = await prisma.babakSup.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBabakSupById = async (id: string) => {
  try {
    const result = await prisma.babakSup.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBabakSupByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.babakSup.findMany({
      where: { idKompetisi: id },
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBabakSupFirstByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.babakSup.findFirst({
      where: { idKompetisi: id },
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
