"use client";
import React, { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { tanggal } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import MenungguPembayaranTiket from "@/components/transaksi/tickets/menungguPembayaran";
import { ticket, transaksi } from "@prisma/client";
import Image from "next/image";
import { HiArrowLongRight } from "react-icons/hi2";

const RiwayatTrans = ({ params }: { params: { id: string } }) => {
  const [session, setSession] = useState<any>();
  const [list, setList] = useState<transaksi>();
  const [tiket, setTiket] = useState<ticket>();
  const [jmlTiket, setJmlTiket] = useState(0);
  const user = session?.user;
  const role = user ? user.role : "user";
  const [show, setShow] = useState("");

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setList(data.transaksi);
          setTiket(data.tickets);
          setJmlTiket(data.jmlTiket);
          setShow("");
        });
    };
    fetching(`/api/transaksi/tiket/payment?search=${params.id}`);
  }, []);

  return (
    <div className="h-full mb-8">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <Script
        src={process.env.NEXT_PUBLIC_MIDTRANS_SNAP_URL}
        data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
      />
      <div className="tablet:mx-10 laptop:mx-14 laptop:w-1/2">
        <div className="my-10">
          <div className="text-lg font-bold my-3 mx-6 my-2">Pembayaran</div>
          {list ? (
            <div className="">
              <div className="bg-stone-100 m-1">
                <div className="p-2">
                  <div className="flex justify-center items-center">
                    <div className="flex justify-center">
                      <div className="mx-1">
                        <Image
                          src={tiket?.logoA || "/kosong.png"}
                          alt="logo"
                          width={30}
                          height={30}
                          className="w-[25px]"
                        />
                      </div>
                      <div className="my-2 mx-1 text-[12px] font-bold">
                        {tiket?.timA}
                      </div>
                    </div>
                    <div className="mx-2 font-bold">VS</div>
                    <div className="flex justify-center">
                      <div className="my-2 mx-1 text-[12px] font-bold">
                        {tiket?.timB}
                      </div>
                      <div className="mx-1">
                        <Image
                          src={tiket?.logoB || "/kosong.png"}
                          alt="logo"
                          width={30}
                          height={30}
                          className="w-[25px]"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="text-center py-1">
                    <div className="flex justify-center text-[12px]">
                      <p className="mx-1">{tiket?.tanggal}</p>
                      <p className="mx-1">|</p>
                      <p className="mx-1">{tiket?.venue}</p>
                      <p className="mx-1">|</p>
                      <p className="mx-1">{tiket?.nomorTanding}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-sm border-slate-400 border-y-[1px] my-1">
                    <div className="">QTY : {jmlTiket} Ticket</div>
                    <div className="m-1 font-bold text-slate-600">
                      {rupiah.format(list?.total || 0)}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center mx-2">
                  <div className="flex items-center">
                    <p className="text-xs text-slate-600">ID Transaksi :</p>
                    <p className="text-sm font-bold mx-2">
                      {list?.idTransaksi}
                    </p>
                  </div>
                  <div className="text-xs text-center">
                    <p className="text-slate-600">Status :</p>
                    <div className="font-bold px-3">
                      {list?.statusBayar === "Menunggu Pembayaran" && (
                        <div className="bg-yellow-300 px-3">
                          {list?.statusBayar}
                        </div>
                      )}
                      {list?.statusBayar === "Lunas" && (
                        <div className="bg-green-400 px-3">
                          {list.statusBayar}
                        </div>
                      )}
                      {list?.statusBayar === "Refund" && (
                        <div className="bg-red-600 px-3 text-white">
                          {list.statusBayar}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="">
                    <div className="px-2">
                      <div className="text-xs text-slate-600 italic">
                        Metode : {list?.metodeBayar}
                      </div>
                      {/* <div className="text-xs text-slate-600 italic">
                        Tanggal :{" "}
                        {tanggal.format(new Date(list?.createdAt || ""))}
                      </div> */}
                    </div>
                  </div>
                  <Link
                    href={`/transaksi/tickets/${list?.id}`}
                    className="flex items-center text-[11px] italic self-start p-4 active:bg-blue-200"
                  >
                    Lihat Detail
                    <HiArrowLongRight size={20} className="mx-1 opacity-50" />
                  </Link>
                </div>
              </div>
              {list?.statusBayar === "Lunas" && (
                <div className="">
                  <div className="text-center bg-stone-100 p-2 rounded-xl mx-[10%]">
                    <p className="font-bold text-green-500 text-md">
                      Transaksi Anda Berhasil.
                    </p>
                    <p className="text-sm italic my-2">
                      Silahkan cek detail transaksi anda.
                    </p>
                  </div>
                  <div
                    onClick={() => setShow(list.id)}
                    className={`text-center p-1 rounded-md mx-[20%] ${show === list.id ? `bg-slate-100` : `bg-blue-600 text-white`}`}
                  >
                    <Link href={`/ticket/ticketing/${list.id}`}>
                      {show === list.id ? `Loading...` : `Show Ticket`}
                    </Link>
                  </div>
                </div>
              )}
              {list?.statusBayar === "Menunggu Pembayaran" && (
                <div className="my-2">
                  <MenungguPembayaranTiket data={list} />
                </div>
              )}
              {list?.statusBayar === "Out of Order" && (
                <div className="text-red-500 text-center italic">
                  Your Payment expired
                </div>
              )}
              {list?.statusBayar === "Gagal" && (
                <div className="text-red-500 text-center italic">
                  Transaksi Anda Gagal
                </div>
              )}
            </div>
          ) : (
            <div className="text-center">
              <p className="italic">Sedang Memuat Data...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RiwayatTrans;
