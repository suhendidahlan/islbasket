import { prisma } from "@/lib/prisma";

export const getDataById = async (id: string) => {
  try {
    const result = await prisma.ticket.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataByTicketId = async (id: string) => {
  try {
    const result = await prisma.ticket.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
