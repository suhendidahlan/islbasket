import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataBoard = async () => {
  try {
    const result = await prisma.boardCommittee.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBoardById = async (id: string) => {
  try {
    const result = await prisma.boardCommittee.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBoardPT = async () => {
  try {
    const result = await prisma.boardCommittee.findMany({
      where: { kategori: "pt" },
      orderBy: { createdAt: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBoardKoor = async () => {
  try {
    const result = await prisma.boardCommittee.findMany({
      where: { kategori: "panitia" },
      orderBy: { createdAt: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBoardCrew = async () => {
  try {
    const result = await prisma.boardCommittee.findMany({
      where: { kategori: "volunteer" },
      orderBy: { createdAt: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
