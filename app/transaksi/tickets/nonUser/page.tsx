"use client";
import React, { useEffect, useState } from "react";
import Script from "next/script";
import type { ticket, transaksi } from "@prisma/client";
import Link from "next/link";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { tanggal } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import MenungguPembayaranTiket from "@/components/transaksi/tickets/menungguPembayaran";
import Image from "next/image";
import { HiArrowLongRight } from "react-icons/hi2";
import { redirect, useSearchParams } from "next/navigation";
import { IoMdClose } from "react-icons/io";

const RiwayatTrans = () => {
  const params = useSearchParams();
  const search = params.get("search");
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
        });
    };
    fetching(`/api/transaksi/tiket/nonUser?search=${search}`);
  }, []);

  //
  const [idTrans, setIdTrans] = useState("");
  const [password, setPassword] = useState("");
  const [popUp, setPopUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submit, setSubmit] = useState("");
  const [res, setRes] = useState("");

  useEffect(() => {
    const fetchPassword = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setRes(data.res);
          setPassword("");
          setLoading(false);
          setSubmit("");
        });
    };
    if (submit !== "") {
      fetchPassword(
        `/api/transaksi/tiket/nonUser/password?idTrans=${idTrans}&search=${password}`,
      );
    }
  }, [submit]);

  useEffect(() => {
    if (res === "success") {
      redirect(`/ticket/ticketing/${idTrans}`);
    }
  }, [res]);

  return (
    <div className="tablet:mx-10 laptop:mx-14 laptop:w-1/2">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <Script
        src={`https://app.midtrans.com/snap/snap.js`}
        data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
      />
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
                      onClick={() => {
                        setPopUp(true);
                        setIdTrans(list.id);
                      }}
                      className={`text-center p-1 rounded-md mx-[20%] shadow-md bg-blue-600 text-white`}
                    >
                      Show Ticket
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
      <div
        className={`${
          popUp ? `top-0 ease-out` : `-top-[100%] hidden ease-out`
        } w-full bg-stone-500/80 fixed laptop:w-[100%] h-screen overflow-y-scroll z-50 duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setPopUp(!popUp);
                setPassword("");
                setIdTrans("");
                setLoading(false);
                setSubmit("");
                setRes("");
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="mt-4">
            <div className="my-5">
              <div className="text-xs text-slate-700">
                <div className="text-xs my-2 font-bold italic">
                  Masukan Password / Kode Akses yang anda buat saat melakukan
                  transaksi pembelian ticket online.
                </div>
              </div>
              <div className="m-4 p-2">
                <div className="mb-4 pt-2">
                  <p className="p-1">Password / Kode Akses :</p>
                  <input
                    type="text"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Password / Kode Akses..."
                    onChange={(e: any) => setPassword(e.target.value)}
                  />
                </div>
              </div>
              <div aria-live="polite" aria-atomic="true">
                <p className="text-sm text-red-500 mt-2 italic">{}</p>
              </div>
              <div
                className={`${password !== "" ? `` : `opacity-50`} shadow-md tracking-[4px] mx-8 my-4 rounded-md text-white bg-gradient-to-l from-blue-700/90 from-10% via-sky-600/75 via-30% to-indigo-500/90 to-90% flex justify-center p-2`}
                onClick={() => {
                  if (password !== "") {
                    setSubmit("submit");
                    setLoading(true);
                  } else {
                    setSubmit("");
                    setLoading(false);
                  }
                }}
              >
                {loading == true ? `PROCESSING...` : `SUBMIT`}
              </div>
            </div>
            <div className="">
              {res === "failed" && (
                <div className="text-sm text-center text-red-500 my-10">
                  Password / Kode Akses Tidak Sesuai. Silahkan Klik Lupa
                  Password dan akan dikirimkan melalui email transaksi ticket
                  anda.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiwayatTrans;
