"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataTransaksiTiketById } from "./data";
import { getDataSeatById } from "@/components/dashboard/ticket/seat/data";

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataTransaksiTiketById(id);
  if (!data) return { message: "No data found" };
  const tiket = await prisma.ticket.findMany({
    where: { idTransaksi: id },
  });
  tiket.map(async (item) => {
    const catTiket = await prisma.kategoriTiket.findUnique({
      where: { id: item.idKategoriTiket },
    });
    const seat = await getDataSeatById(item.idSeat);
    if (!seat) redirect("/");
    if (catTiket?.seatCat === "seat") {
      await prisma.nomorSeat.update({
        data: { isActive: true },
        where: { id: item.idSeat },
      });
    } else {
      await prisma.nomorSeat.update({
        data: { jmlNonSeatBeli: seat.jmlNonSeatBeli - 1 },
        where: { id: item.idSeat },
      });
    }
  });
  await prisma.ticket.deleteMany({
    where: { idTransaksi: id },
  });
  try {
    await prisma.transaksi.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
  redirect("/");
};
