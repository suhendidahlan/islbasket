import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataReferee = async () => {
  try {
    const result = await prisma.referee.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataRefereeById = async (id: string) => {
  try {
    const result = await prisma.referee.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataRefereeByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.referee.findMany({
      where: { idKompetisi: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataRefereeByIdRegional = async (id: string) => {
  try {
    const result = await prisma.referee.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataMatchRefByIdRef = async (id: string) => {
  try {
    const result = await prisma.matchRef.findMany({
      where: { idReferee: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
