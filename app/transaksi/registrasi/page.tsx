"use client";
import React, { useEffect, useState } from "react";
import Script from "next/script";
import type { transaksi } from "@prisma/client";
import Link from "next/link";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { tanggal } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import CountdownTransaksi from "@/components/ticket/transaksi/countdownTransaksi";

const RiwayatTrans = () => {
  const [session, setSession] = useState<any>();
  const [transaksi, setTransaksi] = useState<transaksi[]>([]);
  const user = session?.user;
  const role = user ? user.role : "user";
  const [show, setShow] = useState("");

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setTransaksi(data.transaksi);
      });
  };

  useEffect(() => {
    fetching(`/api/transaksi/registrasi`);
  }, []);

  return (
    <div className="tablet:mx-10 laptop:mx-14 laptop:w-1/2">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="my-8">
        <div className="text-lg font-bold mx-2 bg-stone-100 p-2">
          TRANSACTIONS LIST
        </div>
        {transaksi.map((list: transaksi, i: any) => (
          <div className="my-8" key={list.id}>
            <div className="m-1 flex">
              <p className="text-sm p-1 mr-2">{i + 1}</p>
              <div className="flex justify-between">
                <div className="">
                  <div className="text-sm font-bold active:bg-blue-200">
                    <Link href={`/transaksi/registrasi/${list.id}`}>
                      {list.namaProduk}
                    </Link>
                  </div>
                  <div className="m-1 text-sm font-bold text-slate-600">
                    {rupiah.format(list.total)}
                  </div>
                  <div className="px-2">
                    <div className="text-xs text-slate-600 italic">
                      ID Transksi : {list.idTransaksi}
                    </div>
                    <div className="text-xs text-slate-600 italic">
                      Metode : {list.metodeBayar}
                    </div>
                    <div className="text-xs text-slate-600 italic">
                      Tanggal : {tanggal.format(new Date(list.createdAt))}
                    </div>
                    <div className="text-xs text-slate-600 italic">
                      Status : {list.statusBayar}
                    </div>
                  </div>
                  <div className="">
                    <CountdownTransaksi data={list} />
                  </div>
                </div>
                <Link
                  href={`/transaksi/registrasi/${list.id}`}
                  className="text-[11px] text-slate-500 italic self-start p-4 underline active:bg-blue-200"
                >
                  Lihat Detail
                </Link>
              </div>
            </div>
            {list.statusBayar === "Menunggu Pembayaran" && (
              <div
                onClick={() => setShow(list.id)}
                className={`text-center p-1 rounded-md mx-[20%] shadow-md ${show === list.id ? `bg-slate-100` : `bg-slate-800 text-white`}`}
              >
                <Link href={`/transaksi/registrasi/payment/${list.id}`}>
                  {show === list.id ? `Loading...` : `Lanjutkan Pembayaran`}
                </Link>
              </div>
            )}
            {list.statusBayar === "Out of Order" && (
              <div className="text-red-500 text-center italic">
                Your Payment expired
              </div>
            )}
            {list.statusBayar === "Gagal" && (
              <div className="text-red-500 text-center italic">
                Transaksi Anda Gagal
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RiwayatTrans;
