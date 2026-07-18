import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataInfoRegis = async () => {
  try {
    const result = await prisma.infoRegis.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataInfoRegisById = async (id: string) => {
  try {
    const result = await prisma.infoRegis.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataInfoRegisPoster = async () => {
  try {
    const result = await prisma.infoRegis.findMany({
      orderBy: { createdAt: "asc" },
      where: { kategori: "poster" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataInfoRegisAkun = async () => {
  try {
    const result = await prisma.infoRegis.findMany({
      orderBy: { createdAt: "asc" },
      where: { kategori: "akun" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
