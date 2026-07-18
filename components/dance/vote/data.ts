import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

// PUBLIC VOTE

export const getDataDanceVote = async () => {
  try {
    const result = await prisma.danceVote.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataDanceVoteByIdTeam = async (id: string) => {
  try {
    const result = await prisma.danceVote.findMany({
      where: { idTeam: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataDanceVoteById = async (id: string) => {
  try {
    const result = await prisma.danceVote.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataDanceVoteByIdUser = async (id: string) => {
  try {
    const result = await prisma.danceVote.findFirst({
      where: { idUser: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
