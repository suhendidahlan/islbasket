import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataAbout = async () => {
  try {
    const result = await prisma.aboutus.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataAboutById = async (id: string) => {
  try {
    const result = await prisma.aboutus.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
