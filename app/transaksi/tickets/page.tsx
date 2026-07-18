"use client";
import React, { useEffect, useState } from "react";
import Script from "next/script";
import type { ticket, transaksi } from "@prisma/client";
import Link from "next/link";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { tanggal } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import Image from "next/image";
import { HiArrowLongRight } from "react-icons/hi2";
import { useSearchParams } from "next/navigation";

const RiwayatTrans = () => {
  const [session, setSession] = useState<any>();
  const [transaksi, setTransaksi] = useState<transaksi[]>([]);
  const [tickets, setTickets] = useState<ticket[]>([]);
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
          setTransaksi(data.transaksi);
          setTickets(data.tickets);
          setShow("");
        });
    };
    fetching(`/api/transaksi/tiket`);
  }, []);

  return (
    <div className="tablet:mx-10 laptop:mx-14 laptop:w-1/2">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="my-8">
        <div className="text-lg font-bold mx-2 bg-stone-100 p-2">
          TRANSACTIONS LIST
        </div>
        {transaksi.map((list: transaksi, i: any) => {
          const tick = tickets.filter((dt) => dt.idTransaksi === list.id);
          const tiket = tick[0];
          return (
            <div className="my-8" key={list.id}>
              <div className="m-1 flex">
                <p className="text-sm p-1 mr-2 w-[5%]">{i + 1}</p>
                <div className="w-[95%] bg-stone-100 pb-3">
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
                      <div className="">QTY : {tick.length} Ticket</div>
                      <div className="m-1 font-bold text-slate-600">
                        {rupiah.format(list.total)}
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mx-2">
                    <div className="flex items-center">
                      <p className="text-xs text-slate-600">ID Transaksi :</p>
                      <p className="text-sm font-bold mx-2">
                        {list.idTransaksi}
                      </p>
                    </div>
                    <div className="text-xs text-center">
                      <p className="text-slate-600">Status :</p>
                      <div className="font-bold px-3">
                        {list.statusBayar === "Menunggu Pembayaran" && (
                          <div className="bg-yellow-300 px-3">
                            {list.statusBayar}
                          </div>
                        )}
                        {list.statusBayar === "Lunas" && (
                          <div className="bg-green-400 px-3">
                            {list.statusBayar}
                          </div>
                        )}
                        {list.statusBayar === "Refund" && (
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
                          Metode : {list.metodeBayar}
                        </div>
                        <div className="text-xs text-slate-600 italic">
                          Tanggal : {tanggal.format(new Date(list.createdAt))}
                        </div>
                      </div>
                    </div>
                    <Link
                      href={`/transaksi/tickets/${list.id}`}
                      className="flex items-center text-[11px] italic self-start p-4 active:bg-blue-200"
                    >
                      Lihat Detail
                      <HiArrowLongRight size={20} className="mx-1 opacity-50" />
                    </Link>
                  </div>
                  {list.statusBayar === "Lunas" && (
                    <div
                      onClick={() => setShow(list.id)}
                      className={`text-center p-1 rounded-md mx-[20%] shadow-md ${show === list.id ? `bg-slate-100` : `bg-blue-600 text-white`}`}
                    >
                      <Link href={`/ticket/ticketing/${list.id}`}>
                        {show === list.id ? `Loading...` : `Show Ticket`}
                      </Link>
                    </div>
                  )}
                  {list.statusBayar === "Menunggu Pembayaran" && (
                    <div
                      onClick={() => setShow(list.id)}
                      className={`text-center p-1 rounded-md mx-[20%] shadow-md ${show === list.id ? `bg-slate-100` : `bg-slate-800 text-white`}`}
                    >
                      <Link href={`/transaksi/tickets/payment/${list.id}`}>
                        {show === list.id
                          ? `Loading...`
                          : `Lanjutkan Pembayaran`}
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
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RiwayatTrans;
