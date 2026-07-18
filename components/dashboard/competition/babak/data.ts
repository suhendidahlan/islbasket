import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataBabak = async () => {
  try {
    const result = await prisma.babak.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBabakById = async (id: string) => {
  try {
    const result = await prisma.babak.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBabakByIdRegional = async (id: string) => {
  try {
    const result = await prisma.babak.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBabakByIdNomorTanding = async (id: string) => {
  try {
    const result = await prisma.babak.findMany({
      where: { idNomorTanding: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
