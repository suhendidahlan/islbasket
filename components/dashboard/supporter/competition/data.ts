import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataKompetisiSup = async () => {
  try {
    const result = await prisma.kompetisiSup.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKompetisiSupById = async (id: string) => {
  try {
    const result = await prisma.kompetisiSup.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKompetisiSupByFirst = async () => {
  try {
    const result = await prisma.kompetisiSup.findFirst({
      orderBy: { createdAt: `desc` },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
