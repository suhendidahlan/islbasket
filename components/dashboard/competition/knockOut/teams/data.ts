import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataGugurTeam = async () => {
  try {
    const result = await prisma.gugurTeam.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataGugurTeamtById = async (id: string) => {
  try {
    const result = await prisma.gugurTeam.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataGugurTeamByIdRegional = async (id: string) => {
  try {
    const result = await prisma.gugurTeam.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataGugurTeamByIdNomorTanding = async (id: string) => {
  try {
    const result = await prisma.gugurTeam.findMany({
      where: { idNomorTanding: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataGugurTeamByIdBabak = async (id: string) => {
  try {
    const result = await prisma.gugurTeam.findMany({
      where: { idBabak: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataGugurTeamByIdKnockOut = async (id: string) => {
  try {
    const result = await prisma.gugurTeam.findMany({
      where: { idKnockOut: id },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
