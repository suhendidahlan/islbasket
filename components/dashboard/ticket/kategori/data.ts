import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataKategoriTiket = async () => {
  try {
    const result = await prisma.kategoriTiket.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKategoriTiketById = async (id: string) => {
  try {
    const result = await prisma.kategoriTiket.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKategoriTiketByIdRegional = async (id: string) => {
  try {
    const result = await prisma.kategoriTiket.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKategoriTiketByIdNomorTanding = async (id: string) => {
  try {
    const result = await prisma.kategoriTiket.findMany({
      where: { idNomorTanding: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKategoriTiketByIdHari = async (id: string) => {
  try {
    const result = await prisma.kategoriTiket.findMany({
      where: { idHari: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKategoriTiketByIdPertandingan = async (id: string) => {
  try {
    const result = await prisma.kategoriTiket.findMany({
      where: { idPertandingan: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKategoriTiketByIdPertandinganFirst = async (id: string) => {
  try {
    const result = await prisma.kategoriTiket.findFirst({
      where: { idPertandingan: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPertandinganTiketOn = async () => {
  try {
    const result = await prisma.pertandingan.findMany({
      where: { statusTiket: "on" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPertandinganByIdHariTiketOn = async (id: string) => {
  try {
    const result = await prisma.pertandingan.findMany({
      where: { idHari: id, statusTiket: "on" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
