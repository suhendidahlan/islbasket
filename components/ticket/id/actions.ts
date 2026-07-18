"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  getDataSeatById,
  getDataSeatByIdKategoriTiketNonSeatFirst,
} from "@/components/dashboard/ticket/seat/data";
import { getDataKategoriTiketById } from "@/components/dashboard/ticket/kategori/data";
import { getDataPertandinganById } from "@/components/dashboard/matches/game/data";
import { getDataKompetisiById } from "@/components/dashboard/competition/data";
import { getDataRegionalById } from "@/components/dashboard/competition/regional/data";
import { getDataNoTandingById } from "@/components/dashboard/competition/nomorTanding/data";
import { getDataHariById } from "@/components/dashboard/competition/hari/data";
import { getDataBabakById } from "@/components/dashboard/competition/babak/data";
import { getDataTransaksiByEmailTiketPendahuluan } from "./data";
import { getDataUserById } from "@/components/user/data";

//SCHEMA

const UploadSchema = z.object({
  idUser: z.string().min(1),
  idPertandingan: z.string().min(1),
  idKategoriTiket: z.string().min(1, "Anda belum memilih ticket category."),
  jumlah: z.coerce.number(),
});

const UploadSchemaNonUser = z.object({
  idKategoriTiket: z.string().min(1, "Anda belum memilih ticket category."),
  jumlah: z.coerce.number(),
  nama: z.string().min(1),
  email: z.string().min(1),
});
//STORE

export const storeData = async (prevState: unknown, formData: FormData) => {
  const validatedFields = UploadSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idUser, idPertandingan, idKategoriTiket, jumlah } =
    validatedFields.data;

  const user = await getDataUserById(idUser);

  const tiketKategori = await prisma.kategoriTiket.findUnique({
    where: { id: idKategoriTiket },
  });
  if (!tiketKategori) return { message: "Belum Ada Kategori Ticket Tersedia." };
  const seat = await prisma.nomorSeat.findMany({
    where: { idKategoriTiket: idKategoriTiket, isActive: true },
  });
  //non seat
  const seatNon = await prisma.nomorSeat.findFirst({
    where: { idKategoriTiket: idKategoriTiket },
  });
  if (!seatNon) return { message: "Belum Ada Nomor Seat Tersedia." };
  const jmlSeatNon = seatNon.jmlNonSeatJual - seatNon.jmlNonSeatBeli;
  //
  if (tiketKategori.seatCat === "seat") {
    if (seat.length < jumlah) {
      return {
        message:
          "Jumlah order melebihi tiket yang tersedia. Silahkan refresh page.",
      };
    }
  } else {
    if (jmlSeatNon < jumlah) {
      return {
        message:
          "Jumlah order melebihi tiket yang tersedia. Silahkan refresh page.",
      };
    }
  }
  //
  const pertandingan = await prisma.pertandingan.findUnique({
    where: { id: idPertandingan },
  });
  if (!pertandingan) return { message: "No data found" };

  const idTransaksi = Math.random().toString(32).slice(6);
  // cek transaksi idUser
  const saveTrans = await prisma.transaksi.findMany({
    where: { idUser, statusBayar: "pendahuluan", jenisProduk: "ticket" },
  });
  if (saveTrans) {
    saveTrans.map(async (item) => {
      const tiket = await prisma.ticket.findMany({
        where: { idTransaksi: item.id },
      });
      if (tiket) {
        tiket.map(async (data) => {
          const seat = await prisma.nomorSeat.findUnique({
            where: { id: data.idSeat },
          });
          const seatJml = seat?.jmlNonSeatBeli;
          if (seat) {
            await prisma.nomorSeat.update({
              data: { isActive: true },
              where: { id: seat.id },
            });
          }
          const nonCat = await prisma.kategoriTiket.findUnique({
            where: { id: data.idKategoriTiket },
          });
          if (nonCat?.seatCat === "non") {
            await prisma.nomorSeat.update({
              where: { id: data.idSeat },
              data: { jmlNonSeatBeli: seatJml ? seatJml - tiket.length : 0 },
            });
          }
        });
      }
    });
    await prisma.transaksi.deleteMany({
      where: { idUser, jenisProduk: "ticket", statusBayar: "pendahuluan" },
    });
    await prisma.ticket.deleteMany({
      where: { idUser, statusBayar: "pilih seat" },
    });
  }

  const totalHargaAwal = tiketKategori.harga * jumlah;

  const transaksiAwal = await prisma.transaksi.create({
    data: {
      idTransaksi,
      idUser,
      jenisProduk: "ticket",
      metodeBayar: "belum",
      nama: "belum",
      email: "belum",
      noTelp: "belum",
      idProduk: "belum",
      namaProduk: "Ticket: " + pertandingan.timA + " VS " + pertandingan.timB,
      harga: tiketKategori.harga,
      size: "uncategorized",
      qty: jumlah,
      berat: 0,
      ongkir: 0,
      pajak: 0,
      disc: 0,
      total: totalHargaAwal,
      statusBayar: "pendahuluan",
      pelunas: "belum",
    },
  });

  if (tiketKategori.seatCat === "seat") {
    const tickets = Array.from({ length: jumlah }).map((item, no) => ({
      idKompetisi: pertandingan.idKompetisi,
      idRegional: pertandingan.idRegional,
      idNomorTanding: pertandingan.idNomorTanding,
      idHari: pertandingan.idHari,
      idBabak: pertandingan.idBabak,
      idPertandingan: idPertandingan,
      idKategoriTiket,
      idSeat: "belum",
      kompetisi: pertandingan.kompetisi,
      regional: pertandingan.regional,
      nomorTanding: pertandingan.nomorTanding,
      hariKe: pertandingan.hariKe,
      babak: pertandingan.babak,
      kategoriTiket: tiketKategori.title,
      timA: pertandingan.timA,
      timB: pertandingan.timB,
      logoA: pertandingan.logoA,
      logoB: pertandingan.logoB,
      tanggal: pertandingan.tanggal,
      waktu: pertandingan.pukul,
      venue: pertandingan.venue,
      idTransaksi: transaksiAwal.id,
      idUser,
      nama: user ? user.name : "no name",
      email: user ? user.email : "no email",
      noTelp: user?.telp ? user.telp : "",
      harga: tiketKategori.harga,
      pajak: 0,
      disc: 0,
      total: tiketKategori.harga,
      noSeat: "-",
      jenisBayar: "belum",
      statusBayar: "pilih seat",
      pelunas: "belum",
    }));

    await prisma.ticket.createMany({
      data: tickets,
    });
  } else {
    const tickets = Array.from({ length: jumlah }).map((item, no) => ({
      idKompetisi: pertandingan.idKompetisi,
      idRegional: pertandingan.idRegional,
      idNomorTanding: pertandingan.idNomorTanding,
      idHari: pertandingan.idHari,
      idBabak: pertandingan.idBabak,
      idPertandingan: idPertandingan,
      idKategoriTiket,
      idSeat: seatNon ? seatNon.id : "no data",
      kompetisi: pertandingan.kompetisi,
      regional: pertandingan.regional,
      nomorTanding: pertandingan.nomorTanding,
      hariKe: pertandingan.hariKe,
      babak: pertandingan.babak,
      kategoriTiket: tiketKategori.title,
      timA: pertandingan.timA,
      timB: pertandingan.timB,
      logoA: pertandingan.logoA,
      logoB: pertandingan.logoB,
      tanggal: pertandingan.tanggal,
      waktu: pertandingan.pukul,
      venue: pertandingan.venue,
      idTransaksi: transaksiAwal.id,
      idUser,
      nama: user ? user.name : "no name",
      email: user ? user.email : "no email",
      noTelp: user?.telp ? user.telp : "",
      harga: tiketKategori.harga,
      pajak: 0,
      disc: 0,
      total: tiketKategori.harga,
      noSeat: seatNon ? seatNon.title : "no data",
      jenisBayar: "belum",
      statusBayar: "pilih seat",
      pelunas: "belum",
    }));
    await prisma.ticket.createMany({
      data: tickets,
    });
    const nonSeat = await prisma.nomorSeat.findMany({
      where: { idKategoriTiket: tiketKategori.id },
    });
    nonSeat.map(async (item) => {
      const jmlBeli = await prisma.nomorSeat.findUnique({
        where: { id: item.id },
      });
      const qtBeli = jmlBeli ? jmlBeli.jmlNonSeatBeli : 0;
      await prisma.nomorSeat.update({
        where: { id: item.id },
        data: { jmlNonSeatBeli: qtBeli + jumlah },
      });
    });
  }

  revalidatePath("/");
  redirect(
    `/ticket/identity/user?id=${transaksiAwal.id}&kategori=${idKategoriTiket}&idPertandingan=${pertandingan.id}`,
  );
};

export const storeDataNonUser = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = UploadSchemaNonUser.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idKategoriTiket, jumlah, nama, email } = validatedFields.data;

  const tiketKategori = await getDataKategoriTiketById(idKategoriTiket);
  if (!tiketKategori) return { message: "No data found" };
  //non seat
  const seatNon =
    await getDataSeatByIdKategoriTiketNonSeatFirst(idKategoriTiket);
  if (!seatNon) return { message: "No data found" };
  //
  const kompetisi: any = await getDataKompetisiById(tiketKategori.idKompetisi);
  const regional: any = await getDataRegionalById(tiketKategori.idRegional);
  const nomorTanding: any = await getDataNoTandingById(
    tiketKategori.idNomorTanding,
  );
  const hari: any = await getDataHariById(tiketKategori.idHari);
  const babak: any = await getDataBabakById(tiketKategori.idBabak);
  //
  const pertandingan = await getDataPertandinganById(
    tiketKategori.idPertandingan,
  );
  if (!pertandingan) return { message: "No data found" };

  const idTransaksi = Math.random().toString(32).slice(6);
  // cek transaksi idUser
  const saveTrans = await getDataTransaksiByEmailTiketPendahuluan(email);
  if (saveTrans) {
    saveTrans.map(async (item) => {
      const tiket = await prisma.ticket.findMany({
        where: { idTransaksi: item.id },
      });
      if (tiket) {
        tiket.map(async (data) => {
          const seat = await prisma.nomorSeat.findUnique({
            where: { id: data.idSeat },
          });
          const seatJml = seat?.jmlNonSeatBeli;
          if (seat) {
            await prisma.nomorSeat.update({
              data: { isActive: true },
              where: { id: seat.id },
            });
          }
          const nonCat = await prisma.kategoriTiket.findUnique({
            where: { id: data.idKategoriTiket },
          });
          if (nonCat?.seatCat === "non") {
            await prisma.nomorSeat.update({
              where: { id: data.idSeat },
              data: { jmlNonSeatBeli: seatJml ? seatJml - tiket.length : 0 },
            });
          }
        });
      }
    });
    await prisma.transaksi.deleteMany({
      where: { email, jenisProduk: "ticket", statusBayar: "pendahuluan" },
    });
    await prisma.ticket.deleteMany({
      where: { email, statusBayar: "pilih seat" },
    });
  }

  const totalHargaAwal = tiketKategori.harga * jumlah;

  const transaksiAwal = await prisma.transaksi.create({
    data: {
      idTransaksi,
      idUser: "nonUser",
      jenisProduk: "ticket",
      metodeBayar: "belum",
      nama,
      email,
      noTelp: "belum",
      idProduk: "belum",
      namaProduk: "Ticket: " + pertandingan.timA + " VS " + pertandingan.timB,
      harga: tiketKategori.harga,
      size: "uncategorized",
      qty: jumlah,
      berat: 0,
      ongkir: 0,
      pajak: 0,
      disc: 0,
      total: totalHargaAwal,
      statusBayar: "pendahuluan",
      pelunas: "belum",
    },
  });

  if (tiketKategori.seatCat === "seat") {
    const tickets = Array.from({ length: jumlah }).map((item, no) => ({
      idKompetisi: tiketKategori.idKompetisi,
      idRegional: tiketKategori.idRegional,
      idNomorTanding: tiketKategori.idNomorTanding,
      idHari: tiketKategori.idHari,
      idBabak: tiketKategori.idBabak,
      idPertandingan: tiketKategori.idPertandingan,
      idKategoriTiket,
      idSeat: "belum",
      kompetisi: kompetisi.title,
      regional: regional.title,
      nomorTanding: nomorTanding.title,
      hariKe: hari.title,
      babak: babak.title,
      kategoriTiket: tiketKategori.title,
      timA: pertandingan.timA,
      timB: pertandingan.timB,
      logoA: pertandingan.logoA,
      logoB: pertandingan.logoB,
      tanggal: pertandingan.tanggal,
      waktu: pertandingan.pukul,
      venue: pertandingan.venue,
      idTransaksi: transaksiAwal.id,
      idUser: "nonUser",
      nama,
      email,
      noTelp: "",
      harga: tiketKategori.harga,
      pajak: 0,
      disc: 0,
      total: tiketKategori.harga,
      noSeat: "-",
      jenisBayar: "belum",
      statusBayar: "pilih seat",
      pelunas: "belum",
    }));

    await prisma.ticket.createMany({
      data: tickets,
    });
  } else {
    const tickets = Array.from({ length: jumlah }).map((item, no) => ({
      idKompetisi: tiketKategori.idKompetisi,
      idRegional: tiketKategori.idRegional,
      idNomorTanding: tiketKategori.idNomorTanding,
      idHari: tiketKategori.idHari,
      idBabak: tiketKategori.idBabak,
      idPertandingan: tiketKategori.idPertandingan,
      idKategoriTiket,
      idSeat: seatNon ? seatNon.id : "no data",
      kompetisi: kompetisi.title,
      regional: regional.title,
      nomorTanding: nomorTanding.title,
      hariKe: hari.title,
      babak: babak.title,
      kategoriTiket: tiketKategori.title,
      timA: pertandingan.timA,
      timB: pertandingan.timB,
      logoA: pertandingan.logoA,
      logoB: pertandingan.logoB,
      tanggal: pertandingan.tanggal,
      waktu: pertandingan.pukul,
      venue: pertandingan.venue,
      idTransaksi: transaksiAwal.id,
      idUser: "nonUser",
      nama,
      email,
      noTelp: "",
      harga: tiketKategori.harga,
      pajak: 0,
      disc: 0,
      total: tiketKategori.harga,
      noSeat: seatNon ? seatNon.title : "no data",
      jenisBayar: "belum",
      statusBayar: "pilih seat",
      pelunas: "belum",
    }));
    await prisma.ticket.createMany({
      data: tickets,
    });
    const nonSeat = await prisma.nomorSeat.findMany({
      where: { idKategoriTiket: tiketKategori.id },
    });
    nonSeat.map(async (item) => {
      const jmlBeli = await prisma.nomorSeat.findUnique({
        where: { id: item.id },
      });
      const qtBeli = jmlBeli ? jmlBeli.jmlNonSeatBeli : 0;
      await prisma.nomorSeat.update({
        where: { id: item.id },
        data: { jmlNonSeatBeli: qtBeli + jumlah },
      });
    });
  }

  revalidatePath("/");
  redirect(`/ticket/identity/nonUser/${transaksiAwal.id}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataSeatById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.nomorSeat.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
