import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataRegional = async () => {
  try {
    const result = await prisma.kategoriRegional.findMany({
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataRegionalById = async (id: string) => {
  try {
    const result = await prisma.kategoriRegional.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataRegionalByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.kategoriRegional.findMany({
      where: { idKompetisi: id },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataRegionalDescByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.kategoriRegional.findFirst({
      where: { idKompetisi: id },
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
