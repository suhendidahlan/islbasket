import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataVendors = async () => {
  try {
    const result = await prisma.vendorDok.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataVendorById = async (id: string) => {
  try {
    const result = await prisma.vendorDok.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataVendorsByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.vendorDok.findMany({
      where: { idKompetisi: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataVendorsByIdRegional = async (id: string) => {
  try {
    const result = await prisma.vendorDok.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainDokByIdVendor = async (id: string) => {
  try {
    const result = await prisma.pemainDok.findMany({
      where: { idVendor: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataPemainDokById = async (id: string) => {
  try {
    const result = await prisma.pemainDok.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
