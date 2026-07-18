import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataKnockOut = async () => {
  try {
    const result = await prisma.knockOut.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKnockOutById = async (id: string) => {
  try {
    const result = await prisma.knockOut.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKnockOutByIdRegional = async (id: string) => {
  try {
    const result = await prisma.knockOut.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKnockOutByIdNomorTanding = async (id: string) => {
  try {
    const result = await prisma.knockOut.findMany({
      where: { idNomorTanding: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKnockOutByIdBabak = async (id: string) => {
  try {
    const result = await prisma.knockOut.findMany({
      where: { idBabak: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
