import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataArtikel = async () => {
  try {
    const result = await prisma.artikel.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataArtikelDesc = async (id: number) => {
  try {
    const result = await prisma.artikel.findMany({
      orderBy: { createdAt: "desc" },
      take: id,
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataArtikelSkipFirst = async () => {
  try {
    const result = await prisma.artikel.findMany({
      orderBy: { createdAt: "desc" },
      skip: 1,
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataArtikelById = async (id: string) => {
  try {
    const result = await prisma.artikel.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const truncate = (id: string) => {
  try {
    const result = id?.length > 100 ? `${id.substring(0, 90)}...` : id;
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
