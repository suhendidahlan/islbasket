import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataDokumen = async () => {
  try {
    const result = await prisma.dokumen.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataDokumenById = async (id: string) => {
  try {
    const result = await prisma.dokumen.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// REGULATIOIN

export const getDataRegulasi = async () => {
  try {
    const result = await prisma.dokumen.findMany({
      orderBy: { createdAt: "asc" },
      where: { kategori: "regulasi" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataRegulasiById = async (id: string) => {
  try {
    const result = await prisma.dokumen.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// FORMULIR + DOKUMEN REGISTRASI

export const getDataFormulir = async () => {
  try {
    const result = await prisma.dokumen.findMany({
      orderBy: { createdAt: "asc" },
      where: { kategori: "formulir" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// CONTOH FILE REGISTRATSI

export const getDataContohFileRegis = async () => {
  try {
    const result = await prisma.dokumen.findMany({
      orderBy: { createdAt: "asc" },
      where: { kategori: "contohFileRegis" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
