"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataSeatById } from "@/components/dashboard/ticket/seat/data";
import {
  getDataTiketById,
  getDataTiketByIdTransaksi,
  getDataTiketByIdTransaksiBelum,
} from "../id/data";
import { getDataTransaksiTiketById } from "../transaksi/data";
import { rupiah } from "@/components/pageComponent/intl/intl";

//SCHEMA

const EditSchemaTicketId = z.object({
  idNomorSeat: z.string().min(1),
  nama: z.string().min(1),
  noTelp: z.string().min(1),
});

const EditSchemaNamaTelp = z.object({
  nama: z.string().min(1),
  noTelp: z.string().min(1),
});
const EditSchemaSeat = z.object({
  idNomorSeat: z.string().min(1),
});

const EditSchemaTransaksi = z.object({
  nama: z.string().min(1, "Nama anda belum diisi"),
  email: z.string().min(1, "Email anda belum diisi"),
  noTelp: z.string().min(1, "Nomor Telpon anda belum diisi"),
  metodeBayar: z.string().min(1, "Anda Belum Memilih Metode Bayar."),
  pajak: z.coerce.number(),
  disc: z.coerce.number(),
  total: z.coerce.number(),
});

const CekDiskonSchema = z.object({
  idTransaksi: z.string().min(1),
  token: z.string().min(1),
  subTotal: z.coerce.number(),
});

// UPDATE TIKET ID
export const updateDataTicketNamaTelp = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditSchemaNamaTelp.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { nama, noTelp } = validatedFields.data;
  try {
    await prisma.ticket.update({
      data: {
        nama,
        noTelp,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
};

export const updateDataTicket = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditSchemaSeat.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataTiketById(id);
  if (!data) return { message: "No Data Found" };
  if (data.idSeat !== "belum") {
    await prisma.nomorSeat.update({
      data: {
        isActive: true,
      },
      where: { id: data.idSeat },
    });
  }

  const { idNomorSeat } = validatedFields.data;
  const seatActive = await prisma.nomorSeat.findUnique({
    where: { id: idNomorSeat, isActive: true },
  });

  if (seatActive) {
    const seat = await getDataSeatById(idNomorSeat);
    if (!seat) return { message: "No Data Found" };

    try {
      await prisma.ticket.update({
        data: {
          idSeat: idNomorSeat,
          noSeat: seat.title,
        },
        where: { id },
      });
      await prisma.nomorSeat.update({
        data: {
          isActive: false,
        },
        where: { id: idNomorSeat },
      });
    } catch (error) {
      return { message: "Failed to update data" };
    }
    return { message: "success" };
  } else {
    return { message: "gagal" };
  }
};

// UPDATE TRANSAKSI

export const updateDataTransaksi = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditSchemaTransaksi.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataTransaksiTiketById(id);
  if (!data) return { message: "No Data Found" };

  const { nama, email, noTelp, metodeBayar, pajak, disc, total } =
    validatedFields.data;

  const ticket = await getDataTiketByIdTransaksi(id);
  if (!ticket) return { message: "No Data Found" };

  const ticketBelum = await getDataTiketByIdTransaksiBelum(id);

  const pajakTiket = pajak / data.qty;
  const discTiket = disc / data.qty;
  const totalTiket = total / data.qty;

  if (!ticketBelum) {
    try {
      await prisma.transaksi.update({
        data: {
          nama,
          email,
          noTelp,
          metodeBayar,
          statusBayar: "Menunggu Pembayaran",
          pajak,
          disc,
          total,
        },
        where: { id },
      });
      await prisma.ticket.updateMany({
        data: {
          statusBayar: "Menunggu Pembayaran",
          email,
          pajak: pajakTiket,
          disc: discTiket,
          total: totalTiket,
        },
        where: { idTransaksi: id },
      });
      await prisma.itemsTokenDisc.updateMany({
        data: { isActive: false },
        where: { booked: data.idUser },
      });
    } catch (error) {
      return { message: "Failed to update data" };
    }

    revalidatePath("/");
    redirect(`/transaksi/tickets/payment/${id}`);
  } else {
    return { message: "Nomor Seat Belum diisi." };
  }
};

export const updateDataTransaksiFree = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditSchemaTransaksi.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataTransaksiTiketById(id);
  if (!data) return { message: "No Data Found" };

  const { nama, email, noTelp, metodeBayar, pajak, disc, total } =
    validatedFields.data;

  const ticket = await getDataTiketByIdTransaksi(id);
  if (!ticket) return { message: "No Data Found" };

  const ticketBelum = await getDataTiketByIdTransaksiBelum(id);

  const pajakTiket = pajak / data.qty;
  const discTiket = disc / data.qty;
  const totalTiket = total / data.qty;

  if (!ticketBelum) {
    try {
      await prisma.transaksi.update({
        data: {
          nama,
          email,
          noTelp,
          metodeBayar,
          statusBayar: "Lunas",
          pajak,
          disc,
          total,
          pelunas: "kupon diskon",
        },
        where: { id },
      });
      await prisma.ticket.updateMany({
        data: {
          statusBayar: "Lunas",
          email,
          pajak: pajakTiket,
          disc: discTiket,
          total: totalTiket,
          pelunas: "kupon diskon",
          isActive: true,
        },
        where: { idTransaksi: id },
      });
      await prisma.itemsTokenDisc.updateMany({
        data: { isActive: false },
        where: { booked: data.idUser },
      });
    } catch (error) {
      return { message: "Failed to update data" };
    }

    revalidatePath("/");
    redirect(`/transaksi/tickets/payment/${id}`);
  } else {
    return { message: "Nomor Seat Belum diisi." };
  }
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

// CEK DISKON TIKET

export const cekDiskon = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = CekDiskonSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idTransaksi, token, subTotal } = validatedFields.data;

  const tokenDiskon = await prisma.tokenDiskon.findUnique({
    where: { token: token },
  });

  if (tokenDiskon) {
    if (tokenDiskon.isActive == true) {
      const jmlDiskon = tokenDiskon.jumlah - 1;
      if (tokenDiskon.kategori === "percent") {
        const diskon = subTotal * (tokenDiskon.percent / 100);
        if (tokenDiskon.jumlah > 1) {
          try {
            await prisma.user.update({
              data: {
                diskon: tokenDiskon.percent !== null ? tokenDiskon.percent : 0,
              },
              where: { id },
            });
          } catch (error) {
            return { message: "Failed to update data" };
          }
          try {
            await prisma.tokenDiskon.update({
              data: {
                jumlah: jmlDiskon,
              },
              where: { token },
            });
            await prisma.transaksi.update({
              where: { id: idTransaksi },
              data: {
                disc: diskon,
              },
            });
          } catch (error) {
            return { message: "Failed to update data" };
          }
          revalidatePath("/");
          return {
            message:
              "Selamat, anda mendapatkan potongan harga sebesar " +
              tokenDiskon.percent +
              " %. Berlaku secara otomatis saat anda melakukan checkout.",
          };
        } else if (tokenDiskon.jumlah == 1) {
          try {
            await prisma.user.update({
              data: {
                diskon: tokenDiskon.percent !== null ? tokenDiskon.percent : 0,
              },
              where: { id },
            });
          } catch (error) {
            return { message: "Failed to update data" };
          }
          try {
            await prisma.tokenDiskon.update({
              data: {
                jumlah: jmlDiskon,
                isActive: false,
              },
              where: { token },
            });
            await prisma.transaksi.update({
              where: { id: idTransaksi },
              data: {
                disc: diskon,
              },
            });
          } catch (error) {
            return { message: "Failed to update data" };
          }
          revalidatePath("/");
          return {
            message:
              "Selamat, anda mendapatkan potongan harga sebesar " +
              tokenDiskon.percent +
              " %. Berlaku secara otomatis saat anda melakukan checkout.",
          };
        }
      } else if (tokenDiskon.kategori === "nominal") {
        if (tokenDiskon.jumlah > 1) {
          try {
            await prisma.user.update({
              data: {
                kredit: tokenDiskon.nominal !== null ? tokenDiskon.nominal : 0,
              },
              where: { id },
            });
          } catch (error) {
            return { message: "Failed to update data" };
          }
          try {
            await prisma.tokenDiskon.update({
              data: {
                jumlah: jmlDiskon,
              },
              where: { token },
            });
          } catch (error) {
            return { message: "Failed to update data" };
          }
          revalidatePath("/");
          return {
            message:
              "Selamat, anda mendapatkan potongan harga sebesar " +
              rupiah.format(
                tokenDiskon.nominal !== null ? tokenDiskon.nominal : 0,
              ) +
              " %. Berlaku secara otomatis saat anda melakukan checkout.",
          };
        } else if (tokenDiskon.jumlah == 1) {
          try {
            await prisma.user.update({
              data: {
                kredit: tokenDiskon.nominal !== null ? tokenDiskon.nominal : 0,
              },
              where: { id },
            });
          } catch (error) {
            return { message: "Failed to update data" };
          }
          try {
            await prisma.tokenDiskon.update({
              data: {
                jumlah: jmlDiskon,
                isActive: false,
              },
              where: { token },
            });
          } catch (error) {
            return { message: "Failed to update data" };
          }
          revalidatePath("/");
          return {
            message:
              "Selamat, anda mendapatkan potongan harga sebesar " +
              rupiah.format(
                tokenDiskon.nominal !== null ? tokenDiskon.nominal : 0,
              ) +
              " %. Berlaku secara otomatis saat anda melakukan checkout.",
          };
        }
      }
    } else if (tokenDiskon.isActive == false) {
      return { message: "Maaf, Kupon anda tidak sesuai" };
    }
  } else {
    return { message: "Maaf, Kupon anda tidak sesuai" };
  }
};
