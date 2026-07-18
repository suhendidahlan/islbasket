import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataPertandingan = async () => {
  try {
    const result = await prisma.pertandingan.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPertandinganById = async (id: string) => {
  try {
    const result = await prisma.pertandingan.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPertandinganByIdRegional = async (id: string) => {
  try {
    const result = await prisma.pertandingan.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPertandinganByIdNomorTanding = async (id: string) => {
  try {
    const result = await prisma.pertandingan.findMany({
      where: { idNomorTanding: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPertandinganByIdHari = async (id: string) => {
  try {
    const result = await prisma.pertandingan.findMany({
      where: { idHari: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPertandinganFirstResult = async () => {
  try {
    const result = await prisma.pertandingan.findFirst({
      where: { statusPertandingan: "completed" },
      orderBy: { id: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
