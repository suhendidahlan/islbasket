"use client";
import React, { useEffect, useState } from "react";
import { rupiah, tanggal } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import { ticket, transaksi } from "@prisma/client";
import QRCodeImage from "@/components/pageComponent/qrcode/qrCode";

const RiwayatTransDetail = ({ params }: { params: { id: string } }) => {
  const [session, setSession] = useState<any>();
  const [data, setData] = useState<transaksi>();
  const [items, setItems] = useState<ticket[]>([]);
  const user = session?.user;
  const role: any = session?.user.role;
  const now = new Date();

  const jmlHarga = items.reduce((a, b) => a + b.harga, 0);
  const subTotal = jmlHarga - (data ? data.disc : 0);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setData(data.transaksi);
        setItems(data.items);
      });
  };

  useEffect(() => {
    fetching(`/api/transaksi/detail/ticket?id=${params.id}`);
  }, []);

  return (
    <div className="h-full mb-20 tablet:mx-10 laptop:mx-14 laptop:w-1/2">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="mx-4 my-12">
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
                {/* <p className="text-sm font-bold">{data?.title}</p> */}
              </div>
              <div className="p-1 text-sm">
                <div className="flex items-center w-full my-1 font-bold">
                  <div className="w-[10%]">No</div>
                  <div className="w-[45%]">ID Ticket</div>
                  <div className="w-[20%]">Seat</div>
                  <div className="w-[25%]">Price</div>
                </div>
                {items.map((item, no) => {
                  return (
                    <div
                      className="flex items-center w-full even:bg-stone-100 p-1"
                      key={item.id}
                    >
                      <div className="w-[10%]">{no + 1}</div>
                      <div className="w-[45%]">{item.nama}</div>
                      <div className="w-[20%]">{item.noSeat}</div>
                      <div className="w-[25%]">{rupiah.format(item.harga)}</div>
                    </div>
                  );
                })}
              </div>
              <div className="m-3 p-1">
                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-600">Jumlah Harga :</p>
                  <p className="text-sm">{rupiah.format(jmlHarga)}</p>
                </div>
                <div className="flex justify-between items-center border-b mb-2 pb-2">
                  <p className="text-sm italic text-slate-600">Disc :</p>
                  <p className="text-sm">
                    -( {rupiah.format(data?.disc || 0)} )
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-600">Sub Total :</p>
                  <p className="text-sm">{rupiah.format(subTotal)}</p>
                </div>
                <div
                  className={`flex justify-between items-center ${data?.pajak == 0 ? `hidden` : ``}`}
                >
                  <p className="text-sm text-slate-600">Pajak PPN ( 11% ) :</p>
                  <p className="text-sm italic text-slate-400">
                    {rupiah.format(data?.pajak || 0)}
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
            <QRCodeImage data={data?.idTransaksi || "-"} width={130} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiwayatTransDetail;
