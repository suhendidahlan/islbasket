"use client";
import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { gambar, ticket, transaksi, User } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import { IoIosArrowRoundForward, IoMdClose } from "react-icons/io";
import { rupiah, tanggal } from "@/components/pageComponent/intl/intl";
import { VscEye } from "react-icons/vsc";

const TiketScannerPelunasPage = () => {
  const params = useSearchParams();
  const idUser = params.get("idUser");
  const paramsRoute = useRouter();
  const [transaksi, setTransaksi] = useState<transaksi[]>([]);
  const [transaksiRefund, setTransaksiRefund] = useState<transaksi[]>([]);
  const [pelunas, setPelunas] = useState<User[]>([]);

  const [revenue, setRevenue] = useState(0);
  const [totalTrans, setTotalTrans] = useState(0);
  const [ppn, setPpn] = useState(0);
  const [disc, setDisc] = useState(0);
  const [refund, setRefund] = useState(0);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setTransaksi(data.transaksi);
          setTransaksiRefund(data.transaksiRefund);
          setPelunas(data.pelunas);
        });
    };
    fetching(`/api/dashboard/pelunas`);
  }, []);

  useEffect(() => {
    const rev = transaksi.reduce((a, b) => a + b.total, 0);
    setRevenue(rev);
    const pjk = transaksi.reduce((a, b) => a + b.pajak, 0);
    setPpn(pjk);
    const dsk = transaksi.reduce((a, b) => a + b.disc, 0);
    setDisc(dsk);
    const ttl = rev - pjk - dsk;
    setTotalTrans(ttl);
    const ref = transaksiRefund.reduce((a, b) => a + b.total, 0);
    setRefund(ref);
  }, [transaksi]);

  return (
    <div className="">
      <div className="p-6">
        <div className="bg-stone-100 text-center p-2 my-2">
          Detail Transaction Pelunas
        </div>
        <div className="my-2">
          <div className="bg-stone-100 rounded-xl p-4">
            <div className="flex justify-between items-center my-2">
              <div className="">
                <p className="text-xs text-slate-500">Revenue</p>
                <div className="font-bold text-xl">
                  {rupiah.format(revenue)}
                </div>
              </div>
              <div className="">
                <a
                  href={``}
                  className="bg-slate-800 text-white text-center rounded-xl py-1 px-8 text-sm shadow-md active:bg-blue-200"
                >
                  Refresh
                </a>
              </div>
            </div>
            <div className="my-4 grid grid-cols-3 gap-2">
              <div className="">
                <p className="text-xs text-slate-500">Transaksi</p>
                <div className="text-sm">{rupiah.format(totalTrans)}</div>
              </div>
              <div className="">
                <p className="text-xs text-slate-500">Disc</p>
                <div className="text-sm italic">{rupiah.format(disc)}</div>
              </div>
              <div className="">
                <p className="text-xs text-slate-500">PPN</p>
                <div className="text-sm">{rupiah.format(ppn)}</div>
              </div>
              <div className="">
                <p className="text-xs text-slate-500">Refund</p>
                <div className="text-sm">{rupiah.format(refund)}</div>
              </div>
              <div className="">
                <p className="text-xs text-slate-500">Total Trans</p>
                <div className="text-sm">{transaksi.length}</div>
              </div>
            </div>
          </div>
          <div className="">
            <div className="m-2">
              <div className="flex text-xs text-slate-400 w-full border-b p-1">
                <p className="w-[10%]">No</p>
                <p className="w-[45%]">Nama</p>
                <p className="w-[15%]">Qty</p>
                <p className="w-[30%]">Total</p>
              </div>
              <div className="my-2 h-[700px] overflow-y-scroll">
                <div className="">
                  {pelunas.map((item, i) => {
                    const trans = transaksi.filter(
                      (dt) => dt.pelunas === item.id,
                    );
                    const total = trans.reduce((a, b) => a + b.total, 0);
                    return (
                      <div className="flex text-[15px] my-1 p-1" key={item.id}>
                        <p className="w-[10%] text-slate-400">{i + 1}</p>
                        <div className="w-[45%] active:bg-blue-200">
                          <Link
                            href={`/dashboard/scanStatistik/detail?idUser=${item.id}`}
                          >
                            {item.name}
                          </Link>
                        </div>
                        <p className="w-[15%] text-center">{trans.length}</p>
                        <p className="w-[30%]">{rupiah.format(total)}</p>
                      </div>
                    );
                  })}
                </div>
                {pelunas.length == 0 && (
                  <div className="text-center italic text-sm">
                    Data Tidak Ditemukan.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TiketScannerPelunasPage;
