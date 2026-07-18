import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataGroupStage = async () => {
  try {
    const result = await prisma.groupStage.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataGroupStageById = async (id: string) => {
  try {
    const result = await prisma.groupStage.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataGroupStageByIdRegional = async (id: string) => {
  try {
    const result = await prisma.groupStage.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataGroupStageByIdNomorTanding = async (id: string) => {
  try {
    const result = await prisma.groupStage.findMany({
      where: { idNomorTanding: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataGroupStageByIdBabak = async (id: string) => {
  try {
    const result = await prisma.groupStage.findMany({
      where: { idBabak: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
