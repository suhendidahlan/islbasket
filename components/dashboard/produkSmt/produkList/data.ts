import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataListProdukSmt = async () => {
  try {
    const result = await prisma.produkSmt.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataListProdukSmtById = async (id: string) => {
  try {
    const result = await prisma.produkSmt.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataListProdukSmtByIdKategori = async (id: string) => {
  try {
    const result = await prisma.produkSmt.findMany({
      where: { idKategoriSmt: id },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
