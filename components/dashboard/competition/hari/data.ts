import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataHari = async () => {
  try {
    const result = await prisma.hariKe.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataHariById = async (id: string) => {
  try {
    const result = await prisma.hariKe.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataHariByIdRegional = async (id: string) => {
  try {
    const result = await prisma.hariKe.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataHariByIdRegionalJadwal = async (id: string) => {
  try {
    const result = await prisma.hariKe.findMany({
      where: { idRegional: id },
      orderBy: { id: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
