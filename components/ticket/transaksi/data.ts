import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataTransaksiTiket = async () => {
  try {
    const result = await prisma.transaksi.findMany({
      orderBy: { createdAt: "desc" },
      where: { jenisProduk: "ticket" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTransaksiTiketById = async (id: string) => {
  try {
    const result = await prisma.transaksi.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTransaksiTiketByIdUser = async (id: string) => {
  try {
    const result = await prisma.transaksi.findMany({
      where: { idUser: id },
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
