"use client";
import React, { useEffect, useState } from "react";
import { rupiah, tanggal } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import { transaksi } from "@prisma/client";
import QRCodeImage from "@/components/pageComponent/qrcode/qrCode";

const RiwayatTransDetail = ({ params }: { params: { id: string } }) => {
  const [session, setSession] = useState<any>();
  const [data, setData] = useState<transaksi>();
  const user = session?.user;
  const role: any = session?.user.role;
  const now = new Date();

  const qr = data ? data.id : "";

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setData(data.transaksi);
      });
  };

  useEffect(() => {
    fetching(`/api/registration/transaksi?id=${params.id}`);
  }, []);

  return (
    <div className="h-full mb-20 tablet:mx-10 laptop:mx-14 laptop:w-1/2">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="mx-4 my-10">
        <div className="text-lg italic font-bold my-3 border-b">
          # Transaction Detail
        </div>
        <div className="">
          <div className="w-full m-1 flex">
            <div className="w-full">
              <div className="text-sm text-slate-500 italic mb-2">
                Transaction ID : {data?.idTransaksi}
              </div>
              <div className="text-sm text-slate-500 italic mb-2">
                Tanggal : {tanggal.format(new Date(data?.createdAt || now))}
              </div>
              <div className="">
                <p className="text-sm text-slate-500 italic mb-2">
                  Payment For:
                </p>
                <p className="text-sm font-bold">{data?.namaProduk}</p>
              </div>
              <div className="m-3 p-1">
                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-600">Sub Total :</p>
                  <p className="text-sm">{rupiah.format(data?.harga || 0)}</p>
                </div>
                <div
                  className={`flex justify-between items-center ${data?.pajak == 0 ? `hidden` : ``}`}
                >
                  <p className="text-sm text-slate-600">Pajak PPN ( 11% ) :</p>
                  <p className="text-sm italic text-slate-400">
                    {rupiah.format(data?.pajak || 0)}
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm italic text-slate-600">Disc :</p>
                  <p className="text-sm">
                    -( {rupiah.format(data?.disc || 0)} )
                  </p>
                </div>
                <div className="flex justify-between items-center my-2">
                  <p className="text-md font-bold">Total :</p>
                  <p className="text-md font-bold">
                    {rupiah.format(data?.total || 0)}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="">
            <div className="flex justify-between my-1 items-center">
              <p className="text-xs italic text-slate-500">Name :</p>
              <p className="text-sm">{data?.nama}</p>
            </div>
            <div className="flex justify-between my-1 items-center">
              <p className="text-xs italic text-slate-500">Email :</p>
              <p className="text-sm">{data?.email}</p>
            </div>
            <div className="flex justify-between my-1 items-center">
              <p className="text-xs italic text-slate-500">No. WA/Telp :</p>
              <p className="text-sm">{data?.noTelp}</p>
            </div>
            <div className="flex justify-between my-1 items-center">
              <p className="text-xs italic text-slate-500">Keterangan :</p>
              <p className="text-xs">({data?.keterangan})</p>
            </div>
          </div>
          <div className="flex justify-center">
            <QRCodeImage data={data?.id || "-"} width={130} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiwayatTransDetail;
