"use client";
import type { transaksi } from "@prisma/client";
import React, { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import QRCodeImage from "@/components/pageComponent/qrcode/qrCode";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { DeleteButtonTransaksiDok } from "@/components/dokumentasi/identity/button";

interface Props {
  transaksi: transaksi;
}

const CashPaymentButton = ({ transaksi }: Props) => {
  const [klik, setKlik] = useState(false);
  return (
    <div className="">
      <div className="flex py-2 px-2 justify-around items-center mt-4 cursor-pointer">
        <DeleteButtonTransaksiDok id={transaksi.id} />
        <div
          onClick={() => setKlik(!klik)}
          className="flex w-[80%] justify-between border border-slate-300 rounded-md px-3 py-1"
        >
          <div className="tracking-wider font-bold active:bg-blue-200">
            Bayar
          </div>
        </div>
      </div>
      <div
        className={`${
          klik ? `top-0 ease-out opacity-100` : `-top-[100%] ease-out opacity-0`
        } w-full bg-stone-500/80 fixed laptop:w-[80%] h-screen z-50 duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlik(!klik);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer active:bg-blue-200"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="mt-4">
            <p className="font-bold text-xl text-center bg-stone-100 rounded-md p-2">
              PAYMENT ID
            </p>
            <div className="flex justify-center">
              <QRCodeImage data={transaksi.idTransaksi} width={200} />
            </div>
            <div className="flex justify-center items-center text-xs">
              <p>ID : </p>
              <p className="ml-2 font-bold">{transaksi.idTransaksi}</p>
            </div>
            <div className="mt-2 text-center">
              <p className="text-xs">Total Transaksi : </p>
              <p className="font-bold text-xl">
                {rupiah.format(transaksi.total)}
              </p>
            </div>
            <div className="text-center my-4 bg-stone-100 mx-2 p-2">
              <p>
                Tunjukkan QR-Code kepada panitia penyelenggara dan silahkan
                lakukan pembayaran secara CASH.
              </p>
            </div>
            <div className="text-center text-xs italic text-slate-500">
              <p>
                Jika sudah melakukan pembayaran, silahkan klik konfirmasi di
                bawah ini.
              </p>
            </div>
            <div className="bg-slate-800 p-2 rounded-xl text-white text-center my-3">
              <a href="">Konfirmasi</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CashPaymentButton;
