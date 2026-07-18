import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataTokenDisc = async () => {
  try {
    const result = await prisma.tokenDisc.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTokenDiscById = async (id: string) => {
  try {
    const result = await prisma.tokenDisc.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
