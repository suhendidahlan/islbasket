import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataJabatanById = async (id: string) => {
  try {
    const result = await prisma.jabatan.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataJabatanByKategori = async (id: string) => {
  try {
    const result = await prisma.jabatan.findMany({
      where: { kategori: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
