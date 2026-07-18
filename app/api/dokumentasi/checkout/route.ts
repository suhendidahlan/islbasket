import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cartDok, imageDok, imageDokTrans, pemain } from "@prisma/client";
import { auth } from "@/auth";
import { deleteFile } from "@/lib/s3client/s3client";

export async function POST(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idUser = searchParams.get("idUser");
  const { cart } = await req.json();

  let res;
  let idTrans;

  if (idUser) {
    try {
      //kill prev trans and cart

      await prisma.transaksi.deleteMany({
        where: {
          idUser,
          jenisProduk: "dokumentasi",
          statusBayar: "pendahuluan",
        },
      });
      await prisma.cartDok.deleteMany({
        where: { idUser, isActive: false },
      });

      // create new trans

      cart.map(async (item: cartDok) => {
        await prisma.cartDok.update({
          where: { id: item.id },
          data: { isActive: false },
        });
      });
      //
      const idTransaksi = Math.random().toString(32).slice(6);
      const items: imageDok[] = cart;
      const price = items.reduce((a, b) => a + b.harga, 0);
      const transaksiAwal = await prisma.transaksi.create({
        data: {
          idTransaksi,
          idUser,
          jenisProduk: "dokumentasi",
          metodeBayar: "belum",
          nama: "belum",
          email: "belum",
          noTelp: "belum",
          idProduk: "belum",
          namaProduk: "Pembelian Akses Dokumentasi",
          harga: price,
          size: "uncategorized",
          qty: cart.length,
          berat: 0,
          ongkir: 0,
          pajak: 0,
          disc: 0,
          total: price,
          statusBayar: "pendahuluan",
          pelunas: "belum",
        },
      });

      cart.map(async (item: cartDok) => {
        await prisma.imageDokTrans.create({
          data: {
            idKompetisi: item.idKompetisi,
            idRegional: item.idRegional,
            idNomorTanding: item.idNomorTanding,
            idBabak: item.idBabak,
            idHari: item.idHari,
            idPertandingan: item.idPertandingan,
            idVendor: item.idVendor,
            idImage: item.idImage,
            gambar: item.gambar,
            keyGambar: item.keyGambar,
            idTransaksi: transaksiAwal.id,
            idUser,
            email: "",
            harga: item.harga,
            isActive: false,
            pelunas: "belum",
          },
        });
      });

      idTrans = transaksiAwal.id;
      res = "success";
    } catch (error) {
      res = "failed";
    }
  }

  return NextResponse.json({ res, idTrans });
}
