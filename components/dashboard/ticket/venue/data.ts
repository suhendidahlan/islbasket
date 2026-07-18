import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataVenueTiket = async () => {
  try {
    const result = await prisma.venueTiket.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataVenueTiketById = async (id: string) => {
  try {
    const result = await prisma.venueTiket.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataVenueTiketByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.venueTiket.findMany({
      where: { idKompetisi: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataVenueTiketByIdRegional = async (id: string) => {
  try {
    const result = await prisma.venueTiket.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataVenueTiketByIdVenue = async (id: string) => {
  try {
    const result = await prisma.venueTiket.findMany({
      where: { idVenue: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
