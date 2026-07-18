import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataVenue = async () => {
  try {
    const result = await prisma.venue.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataVenueById = async (id: string) => {
  try {
    const result = await prisma.venue.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataVenueByIdKompetisi = async (id: string) => {
  try {
    const result = await prisma.venue.findMany({
      where: { idKompetisi: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataVenueByIdRegional = async (id: string) => {
  try {
    const result = await prisma.venue.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
