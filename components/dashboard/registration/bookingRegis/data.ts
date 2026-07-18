import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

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

export const getDataBookingRegisUndanganByIdNomorTanding = async (
  id: string
) => {
  try {
    const result = await prisma.bookingRegis.findMany({
      orderBy: { createdAt: "asc" },
      where: { idNomorTanding: id, statusUndangan: "undangan" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBookingRegisNonUndanganByIdNomorTanding = async (
  id: string
) => {
  try {
    const result = await prisma.bookingRegis.findMany({
      orderBy: { createdAt: "asc" },
      where: { idNomorTanding: id, statusUndangan: "non" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
