import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataKategoriProdukSmt = async () => {
  try {
    const result = await prisma.kategoriProdukSmt.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKategoriProdukSmtById = async (id: string) => {
  try {
    const result = await prisma.kategoriProdukSmt.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
