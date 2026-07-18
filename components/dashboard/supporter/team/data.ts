import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataNilaiSup = async () => {
  try {
    const result = await prisma.nilaiSup.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataNilaiSupById = async (id: string) => {
  try {
    const result = await prisma.nilaiSup.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataNilaiSupByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.nilaiSup.findMany({
      where: { idKompetisi: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataNilaiSupByIdBabak = async (id: string) => {
  try {
    const result = await prisma.nilaiSup.findMany({
      where: { idBabak: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataNilaiSupByIdBabakKlasemen = async (id: string) => {
  try {
    const result = await prisma.nilaiSup.findMany({
      where: { idBabak: id },
      orderBy: { total: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// PEMAIN

export const getDataPemainSup = async () => {
  try {
    const result = await prisma.pemainSup.findMany({
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainSupById = async (id: string) => {
  try {
    const result = await prisma.pemainSup.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainSupByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.pemainSup.findMany({
      where: { idKompetisi: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainSupByIdBabak = async (id: string) => {
  try {
    const result = await prisma.pemainSup.findMany({
      where: { idBabak: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainSupByIdTeam = async (id: string) => {
  try {
    const result = await prisma.pemainSup.findMany({
      where: { idTeam: id },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainSupByIdTeamKetua = async (id: string) => {
  try {
    const result = await prisma.pemainSup.findMany({
      where: { idTeam: id, jabatan: "ketua" },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainSupByIdTeamWakil = async (id: string) => {
  try {
    const result = await prisma.pemainSup.findMany({
      where: { idTeam: id, jabatan: "wakil" },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainSupByIdTeamTiket = async (id: string) => {
  try {
    const result = await prisma.pemainSup.findMany({
      where: { idTeam: id, jabatan: "tiket" },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
