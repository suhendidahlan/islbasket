import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataTiket = async () => {
  try {
    const result = await prisma.ticket.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTiketById = async (id: string) => {
  try {
    const result = await prisma.ticket.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTiketByIdRegional = async (id: string) => {
  try {
    const result = await prisma.ticket.findMany({
      where: { idRegional: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTiketByIdNomorTanding = async (id: string) => {
  try {
    const result = await prisma.ticket.findMany({
      where: { idNomorTanding: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTiketByIdHari = async (id: string) => {
  try {
    const result = await prisma.ticket.findMany({
      where: { idHari: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTiketByIdPertandingan = async (id: string) => {
  try {
    const result = await prisma.ticket.findMany({
      where: { idPertandingan: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTiketByIdKategoriTiket = async (id: string) => {
  try {
    const result = await prisma.ticket.findMany({
      where: { idKategoriTiket: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTiketByIdTransaksi = async (id: string) => {
  try {
    const result = await prisma.ticket.findMany({
      where: { idTransaksi: id },
      orderBy: { id: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTiketByIdTransaksiBelum = async (id: string) => {
  try {
    const result = await prisma.ticket.findFirst({
      where: { idSeat: "belum", idTransaksi: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

//TRANSAKSI
export const getDataTransaksiByIdUserTiketPendahuluan = async (id: string) => {
  try {
    const result = await prisma.transaksi.findMany({
      where: { idUser: id, jenisProduk: "ticket", statusBayar: "pendahuluan" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTransaksiByEmailTiketPendahuluan = async (id: string) => {
  try {
    const result = await prisma.transaksi.findMany({
      where: { email: id, jenisProduk: "ticket", statusBayar: "pendahuluan" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
