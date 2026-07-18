import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataTeamDance = async () => {
  try {
    const result = await prisma.teamDance.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTeamDanceById = async (id: string) => {
  try {
    const result = await prisma.teamDance.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTeamDanceByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.teamDance.findMany({
      where: { idKompetisi: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTeamDanceByIdBabak = async (id: string) => {
  try {
    const result = await prisma.teamDance.findMany({
      where: { idBabak: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// PEMAIN

export const getDataPemainDance = async () => {
  try {
    const result = await prisma.pemainDance.findMany({
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainDanceById = async (id: string) => {
  try {
    const result = await prisma.pemainDance.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainDanceByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.pemainDance.findMany({
      where: { idKompetisi: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainDanceByIdBabak = async (id: string) => {
  try {
    const result = await prisma.pemainDance.findMany({
      where: { idBabak: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainDanceByIdTeam = async (id: string) => {
  try {
    const result = await prisma.pemainDance.findMany({
      where: { idTeam: id },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
