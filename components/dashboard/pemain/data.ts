import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataPemain = async () => {
  try {
    const result = await prisma.pemain.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainById = async (id: string) => {
  try {
    const result = await prisma.pemain.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.pemain.findMany({
      where: { idKompetisi: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainByIdRegional = async (id: string) => {
  try {
    const result = await prisma.pemain.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainByIdNomorTanding = async (id: string) => {
  try {
    const result = await prisma.pemain.findMany({
      where: { idNomorTanding: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainByIdTeam = async (id: string) => {
  try {
    const result = await prisma.pemain.findMany({
      where: { idTeam: id },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainByIdTeamPemain = async (id: string) => {
  try {
    const result = await prisma.pemain.findMany({
      where: { idTeam: id, posisi: "pemain" },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainByIdTeamManager = async (id: string) => {
  try {
    const result = await prisma.pemain.findMany({
      where: { idTeam: id, posisi: "manager" },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainByIdTeamPelatih = async (id: string) => {
  try {
    const result = await prisma.pemain.findMany({
      where: { idTeam: id, posisi: "pelatih" },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainByIdTeamAsisten = async (id: string) => {
  try {
    const result = await prisma.pemain.findMany({
      where: { idTeam: id, posisi: "asisten" },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainByIdTeamSuporter = async (id: string) => {
  try {
    const result = await prisma.pemain.findMany({
      where: { idTeam: id, posisi: "suporter" },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPlayersByIdTeam = async (id: string) => {
  try {
    const result = await prisma.pemain.findMany({
      where: { idTeam: id, jabatan: "pemain" },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPlayersByIdTeamVerified = async (id: string) => {
  try {
    const result = await prisma.pemain.findMany({
      where: { idTeam: id, jabatan: "pemain", statusVerif: "lolos" },
      orderBy: { id: "asc" },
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
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataOfficialsByIdTeamVerified = async (id: string) => {
  try {
    const result = await prisma.pemain.findMany({
      where: { idTeam: id, jabatan: "official", statusVerif: "lolos" },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
