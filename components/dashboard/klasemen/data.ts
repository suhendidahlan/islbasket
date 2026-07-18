import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataKlasemen = async () => {
  try {
    const result = await prisma.klasemen.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKlasemenById = async (id: string) => {
  try {
    const result = await prisma.klasemen.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKlasemenByIdRegional = async (id: string) => {
  try {
    const result = await prisma.klasemen.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKlasemenByIdNomorTanding = async (id: string) => {
  try {
    const result = await prisma.klasemen.findMany({
      where: { idNomorTanding: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKlasemenByIdBabak = async (id: string) => {
  try {
    const result = await prisma.klasemen.findMany({
      where: { idBabak: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKlasemenByIdGroupStage = async (id: string) => {
  try {
    const result = await prisma.klasemen.findMany({
      where: { idGroup: id },
      orderBy: [
        { poin: `desc` },
        { golSelisih: `desc` },
        { golMasuk: `desc` },
        { akumulasiKartu: `asc` },
      ],
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
