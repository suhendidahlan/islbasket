import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataTeam = async () => {
  try {
    const result = await prisma.team.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTeamById = async (id: string) => {
  try {
    const result = await prisma.team.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTeamsByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.team.findMany({
      where: { idKompetisi: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTeamsByIdRegional = async (id: string) => {
  try {
    const result = await prisma.team.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTeamsByIdNomorTanding = async (id: string) => {
  try {
    const result = await prisma.team.findMany({
      where: { idNomorTanding: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainsByIdTeam = async (id: string) => {
  try {
    const result = await prisma.pemain.findMany({
      where: { idTeam: id, jabatan: "pemain" },
      orderBy: { createdAt: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataOfficialsByIdTeam = async (id: string) => {
  try {
    const result = await prisma.pemain.findMany({
      where: { idTeam: id, jabatan: "official" },
      orderBy: { createdAt: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
