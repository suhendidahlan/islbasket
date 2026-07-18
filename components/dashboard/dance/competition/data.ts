import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataKompetisiDance = async () => {
  try {
    const result = await prisma.kompetisiDance.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKompetisiDanceById = async (id: string) => {
  try {
    const result = await prisma.kompetisiDance.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKompetisiDanceByFirst = async () => {
  try {
    const result = await prisma.kompetisiDance.findFirst({
      orderBy: { createdAt: `desc` },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
