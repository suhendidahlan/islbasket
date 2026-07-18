import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataSeat = async () => {
  try {
    const result = await prisma.nomorSeat.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataSeatById = async (id: string) => {
  try {
    const result = await prisma.nomorSeat.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataSeatByIdRegional = async (id: string) => {
  try {
    const result = await prisma.nomorSeat.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataSeatByIdNomorTanding = async (id: string) => {
  try {
    const result = await prisma.nomorSeat.findMany({
      where: { idNomorTanding: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataSeatByIdHari = async (id: string) => {
  try {
    const result = await prisma.nomorSeat.findMany({
      where: { idHari: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataSeatByIdPertandingan = async (id: string) => {
  try {
    const result = await prisma.nomorSeat.findMany({
      where: { idPertandingan: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataSeatByIdKategoriTiket = async (id: string) => {
  try {
    const result = await prisma.nomorSeat.findMany({
      where: { idKategoriTiket: id },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataSeatByIdKategoriTiketTrue = async (id: string) => {
  try {
    const result = await prisma.nomorSeat.findMany({
      where: { idKategoriTiket: id, isActive: true },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataSeatByIdKategoriTiketFalse = async (id: string) => {
  try {
    const result = await prisma.nomorSeat.findMany({
      where: { idKategoriTiket: id, isActive: false },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataSeatByIdMakeTrue = async (id: string) => {
  try {
    const result = await prisma.nomorSeat.findUnique({
      where: { id },
    });
    if (result?.isActive == false) {
      await prisma.nomorSeat.update({
        data: {
          isActive: true,
        },
        where: { id },
      });
    }
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataSeatByIdKategoriTiketNonSeatFirst = async (id: string) => {
  try {
    const result = await prisma.nomorSeat.findFirst({
      where: { idKategoriTiket: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
