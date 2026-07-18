import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataTimUndangan = async () => {
  try {
    const result = await prisma.timUndangan.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTimUndanganById = async (id: string) => {
  try {
    const result = await prisma.timUndangan.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTimUndanganByIdNomorTanding = async (id: string) => {
  try {
    const result = await prisma.timUndangan.findMany({
      where: { idNomorTanding: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTimByIdNomorTandingUndangan = async (id: string) => {
  try {
    const result = await prisma.team.findMany({
      where: { idNomorTanding: id, statusVerif: "undangan" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// BOOKING REGIS

export const getDataBookingRegis = async () => {
  try {
    const result = await prisma.bookingRegis.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBookingRegisById = async (id: string) => {
  try {
    const result = await prisma.bookingRegis.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBookingRegisByIdTeamUndangan = async (id: string) => {
  try {
    const result = await prisma.bookingRegis.findMany({
      where: { idTeamUndangan: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// INFO REGIS

export const getDataInfoRegis = async () => {
  try {
    const result = await prisma.infoRegis.findMany({
      orderBy: { createdAt: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
