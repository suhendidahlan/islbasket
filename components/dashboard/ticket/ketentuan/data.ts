import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataKetentuanTiket = async () => {
  try {
    const result = await prisma.ketentuanTiket.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKetentuanTiketById = async (id: string) => {
  try {
    const result = await prisma.ketentuanTiket.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKetentuanUmum = async () => {
  try {
    const result = await prisma.ketentuanTiket.findMany({
      orderBy: { createdAt: "asc" },
      where: { kategori: "umum" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKetentuanKhususTiket = async () => {
  try {
    const result = await prisma.ketentuanTiket.findMany({
      orderBy: { createdAt: "asc" },
      where: { kategori: "tiket" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
