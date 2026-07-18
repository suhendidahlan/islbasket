"use client";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import Link from "next/link";
import Image from "next/image";
import { produkSmt } from "@prisma/client";
import { rupiah } from "@/components/pageComponent/intl/intl";

export default function ProdukPage({ params }: { params: { id: string } }) {
  const [produk, setProduk] = useState<produkSmt>();
  const [session, setSession] = useState<any>();
  const [gambar, setGambar] = useState(produk?.image1);
  const user = session?.user;
  const role = user ? user.role : "user";

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setProduk(data.produk);
        setGambar(data.produk.image1);
      });
  };

  function handleGambar1(e: any) {
    e.preventDefault();
    setGambar(produk?.image1);
  }
  function handleGambar2(e: any) {
    e.preventDefault();
    setGambar(produk?.image2);
  }
  function handleGambar3(e: any) {
    e.preventDefault();
    setGambar(produk?.image3);
  }
  useEffect(() => {
    fetching(`/api/produkSmt/id?search=${params.id}`);
  }, []);
  return (
    <div>
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="">
        <div className="px-5 tablet:px-10 laptop:px-14" key={produk?.id}>
          <div className="laptop:flex laptop:justify-between">
            <div className="laptop:w-1/2 laptop:m-4">
              <Link
                href={gambar || ""}
                className="flex justify-center items-center bg-slate-100 p-5"
              >
                <Image
                  src={gambar || "/user.jpg"}
                  alt=""
                  width={500}
                  height={500}
                  className="w-[250px] laptop:w-[500px]"
                />
              </Link>
              <div className="flex laptop:m-4">
                <Image
                  src={produk?.image1 || "/user.jpg"}
                  alt=""
                  width={100}
                  height={100}
                  className="m-1 cursor-pointer"
                  onClick={handleGambar1}
                />
                <Image
                  src={produk?.image2 || "/user.jpg"}
                  alt=""
                  width={100}
                  height={100}
                  className="m-1 cursor-pointer"
                  onClick={handleGambar2}
                />
                <Image
                  src={produk?.image3 || "/user.jpg"}
                  alt=""
                  width={100}
                  height={100}
                  className="m-1 cursor-pointer"
                  onClick={handleGambar3}
                />
              </div>
            </div>
            <div className="laptop:w-1/2 laptop:m-4">
              <div className="p-2">
                <div className="text-2xl font-bold">{produk?.title}</div>
                {produk?.hargaDisc || 0 > 0 ? (
                  <div className="my-2">
                    <div
                      className="text-md font-normal text-slate-400"
                      style={{ textDecoration: "line-through" }}
                    >
                      {rupiah.format(produk?.hargaDisc || 0)}
                    </div>
                    <div className="text-lg font-medium text-slate-600">
                      {rupiah.format(produk?.harga || 0)}
                    </div>
                  </div>
                ) : (
                  <div className="my-2 text-lg font-medium text-slate-600">
                    {rupiah.format(produk?.harga || 0)}
                  </div>
                )}

                <div className="text-xs italic">
                  * Belum termasuk PPN dan Ongkir
                </div>
              </div>
              <div className="mb-6">
                <div className="">
                  <p className="m-2 py-2 text-xl font-bold border-b">
                    Detail Product
                  </p>
                  <p className="p-2 text-[14px] text-slate-600">
                    {produk?.deskripsi}
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* <div className="mt-4 mb-2 mx-2 bg-slate-100">
            <div className="px-5 py-2 text-slate-800 font-bold text-xl text-center">
              Size Chart
            </div>
            <p className="px-3 text-center text-[13px] text-slate-600 italic">
              List Ukuran Jersey by SUHE Apparel
            </p>
            <Link
              href={`/size chart jersey.jpg`}
              className="flex justify-center"
            >
              <Image
                src={`/size chart jersey.jpg`}
                alt="size"
                width={600}
                height={600}
                className="m-2 w-[320px] laptop:w-[600px]"
              />
            </Link>
          </div> */}
          <div className="mb-6">
            <div className="">
              <p className="m-2 py-2 text-xl font-bold border-b">Shipping</p>
              <p className="p-2 text-[14px] text-slate-600">
                - Pastikan anda telah memilih jenis layanan kurir yang tersedia
                berdasarkan alamat pengiriman. <br />- Order akan diproses
                setelah melakukan pembayaran melalui payment gate yang tersedia.{" "}
                <br />
                - Update status pengiriman melalui detail transaksi pada akun
                anda. <br />- Apabila anda melalukan single transaction (tanpa
                akun), anda dapat menghubungi melalui WhatsApp CS Admin SUHE
                Apparel : 0859-6238-4140
              </p>
            </div>
          </div>
          <div className="mb-6">
            <div className="">
              <p className="m-2 py-2 text-xl font-bold border-b">
                Return & Exchange
              </p>
              <p className="p-2 text-[14px] text-slate-600">
                - Pengembalian atau penukaran produk hanya dapat diproses H+7
                barang diterima. <br />- Pastikan untuk menghubungi terlebih
                dahulu contact WhatsApp CS Admin SUHE Apparel : 0859-6238-4140
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
