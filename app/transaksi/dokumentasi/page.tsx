"use client";
import React, { useEffect, useState } from "react";
import Script from "next/script";
import type { imageDokTrans, ticket, transaksi } from "@prisma/client";
import Link from "next/link";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { tanggal } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import Image from "next/image";
import { HiArrowLongRight } from "react-icons/hi2";

const RiwayatTrans = () => {
  const [session, setSession] = useState<any>();
  const [transaksi, setTransaksi] = useState<transaksi[]>([]);
  const [items, setItems] = useState<imageDokTrans[]>([]);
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
          setItems(data.items);
          setShow("");
        });
    };
    fetching(`/api/transaksi/dokumentasi`);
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
          const myItem = items.filter((dt) => dt.idTransaksi === list.id);
          return (
            <div className="my-8" key={list.id}>
              <div className="m-1 flex">
                <p className="text-sm p-1 mr-2 w-[5%]">{i + 1}</p>
                <div className="w-[95%] bg-stone-100 pb-3">
                  <div className="text-[15px] font-medium p-2">
                    {list.namaProduk}
                  </div>
                  <div className="flex justify-between items-center text-sm border-slate-400 border-y-[1px] my-1">
                    <div className="">QTY : {myItem.length} Pictures</div>
                    <div className="m-1 font-bold text-slate-600">
                      {rupiah.format(list.total || 0)}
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
                          Nama : {list.nama}
                        </div>
                        <div className="text-xs text-slate-600 italic">
                          Metode : {list.metodeBayar}
                        </div>
                        <div className="text-xs text-slate-600 italic">
                          Tanggal : {tanggal.format(new Date(list.createdAt))}
                        </div>
                      </div>
                    </div>
                    <Link
                      href={`/transaksi/dokumentasi/${list.id}`}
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
                      <Link
                        href={`/documentation/myPictures?search=${list.id}`}
                      >
                        {show === list.id ? `Loading...` : `Show Pictures`}
                      </Link>
                    </div>
                  )}
                  {list.statusBayar === "Menunggu Pembayaran" && (
                    <div
                      onClick={() => setShow(list.id)}
                      className={`text-center p-1 rounded-md mx-[20%] shadow-md ${show === list.id ? `bg-slate-100` : `bg-slate-800 text-white`}`}
                    >
                      <Link href={`/transaksi/dokumentasi/payment/${list.id}`}>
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
        {/* <div className="my-5 mx-[20%] p-2 rounded-md bg-stone-100 text-center">
          <Link href={`/documentation/myPictures?search=all`}>
            Show All Pictures
          </Link>
        </div> */}
      </div>
    </div>
  );
};

export default RiwayatTrans;
