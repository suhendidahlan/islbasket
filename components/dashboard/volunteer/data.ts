import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataVolunteer = async () => {
  try {
    const result = await prisma.volunteer.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataVolunteerById = async (id: string) => {
  try {
    const result = await prisma.volunteer.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataVolunteerByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.volunteer.findMany({
      where: { idKompetisi: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataVolunteerByIdRegional = async (id: string) => {
  try {
    const result = await prisma.volunteer.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
