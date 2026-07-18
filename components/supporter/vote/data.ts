import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

// PUBLIC VOTE

export const getDataPVote = async () => {
  try {
    const result = await prisma.pVote.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPVoteByIdTeam = async (id: string) => {
  try {
    const result = await prisma.pVote.findMany({
      where: { idTeam: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPVoteById = async (id: string) => {
  try {
    const result = await prisma.pVote.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPVoteByIdUser = async (id: string) => {
  try {
    const result = await prisma.pVote.findFirst({
      where: { idUser: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// COOR VOTE

export const getDataKVote = async () => {
  try {
    const result = await prisma.kVote.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKVoteById = async (id: string) => {
  try {
    const result = await prisma.kVote.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKVoteByIdBabak = async (id: string) => {
  try {
    const result = await prisma.kVote.findMany({
      orderBy: { createdAt: "desc" },
      where: { idBabak: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKVoteByIdUser = async (id: string) => {
  try {
    const result = await prisma.kVote.findFirst({
      where: { idUser: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
