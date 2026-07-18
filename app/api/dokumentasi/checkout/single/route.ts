import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cartDok, imageDok, imageDokTrans, pemain } from "@prisma/client";
import { auth } from "@/auth";
import { deleteFile } from "@/lib/s3client/s3client";

export async function POST(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idUser = searchParams.get("idUser");
  const { myView } = await req.json();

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

      const idTransaksi = Math.random().toString(32).slice(6);
      const items: imageDok = myView;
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
          harga: items.harga,
          size: "uncategorized",
          qty: 1,
          berat: 0,
          ongkir: 0,
          pajak: 0,
          disc: 0,
          total: items.harga,
          statusBayar: "pendahuluan",
          pelunas: "belum",
        },
      });

      await prisma.imageDokTrans.create({
        data: {
          idKompetisi: items.idKompetisi,
          idRegional: items.idRegional,
          idNomorTanding: items.idNomorTanding,
          idBabak: items.idBabak,
          idHari: items.idHari,
          idPertandingan: items.idPertandingan,
          idVendor: items.idVendor,
          idImage: items.id,
          gambar: items.gambar,
          keyGambar: items.keyGambar,
          idTransaksi: transaksiAwal.id,
          idUser,
          email: "",
          harga: items.harga,
          isActive: false,
          pelunas: "belum",
        },
      });

      idTrans = transaksiAwal.id;
      res = "success";
    } catch (error) {
      res = "failed";
    }
  }

  return NextResponse.json({ res, idTrans });
}
