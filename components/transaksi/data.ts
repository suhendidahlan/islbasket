import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataTransaksi = async () => {
  try {
    const result = await prisma.transaksi.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTransaksiById = async (id: string) => {
  try {
    const result = await prisma.transaksi.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
