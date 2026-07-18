import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataNoTanding = async () => {
  try {
    const result = await prisma.nomorTanding.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataNoTandingById = async (id: string) => {
  try {
    const result = await prisma.nomorTanding.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataNoTandingByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.nomorTanding.findMany({
      where: { idKompetisi: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataNoTandingByIdRegional = async (id: string) => {
  try {
    const result = await prisma.nomorTanding.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
