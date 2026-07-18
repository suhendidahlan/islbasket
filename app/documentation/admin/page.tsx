"use client";
import React, { useEffect, useState } from "react";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import {
  gambar,
  imageDokTrans,
  transaksi,
  User,
  vendorDok,
} from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import { rupiah, tanggal } from "@/components/pageComponent/intl/intl";
import { HiArrowLongRight } from "react-icons/hi2";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import QRCodeImage from "@/components/pageComponent/qrcode/qrCodeImage";
import Navbar from "@/components/pageComponent/navbar/page";

const TiketScannerPelunasPage = () => {
  const params = useSearchParams();
  const idRegional = params.get("idRegional");
  const paramsRoute = useRouter();
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [akses, setAkses] = useState<boolean>(true);
  const [logo, setLogo] = useState<gambar>();
  const [allItems, setAllItems] = useState<imageDokTrans[]>([]);
  const [transaksi, setTransaksi] = useState<transaksi[]>([]);
  const [vendor, setVendor] = useState<vendorDok[]>([]);

  const [revenue, setRevenue] = useState(0);
  const [myRev, setMyRev] = useState(0);
  const [panitiaRev, setPanitiaRev] = useState(0);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setAllItems(data.allItems);
          setTransaksi(data.transaksi);
          setSession(data.session);
          setVendor(data.vendor);
          setAkses(data.akses);
        });
    };
    fetching(`/api/dokumentasi/admin?idRegional=${idRegional}`);
  }, []);

  useEffect(() => {
    if (akses == false) {
      redirect(`/notFound`);
    }
  }, [akses]);

  useEffect(() => {
    const rev = allItems.reduce((a, b) => a + b.harga, 0);
    setRevenue(rev);
    const myRevenue = (rev * 60) / 100;
    setMyRev(myRevenue);
    const panRev = (rev * 40) / 100;
    setPanitiaRev(panRev);
  }, [allItems]);

  // see detail
  interface newTrans {
    id: number;
    idTrans: string;
    idPertandingan: string;
    nama: string;
    email: string;
    qty: number;
    price: number;
  }
  const [myTrans, setMyTrans] = useState<newTrans[]>([]);
  const [myResult, setMyResult] = useState<newTrans[]>([]);
  const [filTiket, setFilTiket] = useState<imageDokTrans[]>([]);
  useEffect(() => {
    if (filTiket.length > 0) {
      const listTr: newTrans[] = [];
      const newList = filTiket.filter((obj, i, arr) => {
        return arr.findIndex((dt) => dt.idTransaksi === obj.idTransaksi) === i;
      });
      if (newList.length > 0) {
        newList.map((ls, i) => {
          const qty = filTiket.filter(
            (dt) => dt.idTransaksi === ls.idTransaksi,
          );
          const harga = qty.reduce((a, b) => a + b.harga, 0);
          let nama;
          let email;
          if (transaksi.length > 0) {
            const tran = transaksi.filter((tr) => tr.id === ls.idTransaksi)[0];
            if (tran) {
              nama = tran.nama;
              email = tran.email;
            } else {
              nama = "no";
              email = "no";
            }
          } else {
            nama = "no";
            email = "no";
          }
          const objek = {
            id: i,
            idTrans: ls.idTransaksi,
            idPertandingan: ls.idPertandingan,
            nama,
            email,
            qty: qty.length,
            price: harga,
          };
          listTr.push(objek);
        });
      }
      setMyTrans(listTr);
      setMyResult(listTr);
    }
  }, [filTiket]);

  //search
  const [searchTrans, setSearchTrans] = useState("");
  const [butSearch, setButSearch] = useState(false);
  useEffect(() => {
    if (butSearch == true) {
      const src = myTrans.filter(
        (dt) =>
          dt.idTrans === searchTrans ||
          dt.nama.toLowerCase().includes(searchTrans.toLowerCase()) ||
          dt.email === searchTrans,
      );
      if (src.length > 0) {
        setMyResult(src);
        setButSearch(false);
      } else {
        setMyResult([]);
        setButSearch(false);
      }
    }
  }, [butSearch]);

  const { debounce } = useDebounce();
  const clearTr = () => {
    setMyResult(myTrans);
    setButSearch(false);
  };
  const debounceClear = debounce(clearTr, 2000);

  useEffect(() => {
    if (searchTrans === "") {
      debounceClear();
    }
  }, [searchTrans]);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="p-3 pt-[100px]">
        <div className="w-full flex justify-end items-center">
          <div className="bg-stone-100 text-center p-2 my-2 w-1/2 active:bg-green-100 mx-1">
            <Link
              href={`/documentation/admin/list?idRegional=${idRegional}`}
              className="flex items-center justify-end"
            >
              Check Pictures
              <HiArrowLongRight size={30} className="mx-1 opacity-50" />
            </Link>
          </div>
        </div>
        <div className="bg-stone-100 text-center p-2 my-2">
          Detail Transaction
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
                <p className="text-xs text-slate-500">Total Sold</p>
                <div className="text-sm">{allItems.length}</div>
              </div>
              <div className="">
                <p className="text-xs text-slate-500">my Revenue</p>
                <div className="text-sm">{rupiah.format(myRev)}</div>
              </div>
              <div className="">
                <p className="text-xs text-slate-500">Panitia</p>
                <div className="text-sm">{rupiah.format(panitiaRev)}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="">
          {vendor.map((prt: vendorDok, i: any) => {
            const tick = allItems.filter((dt) => dt.idVendor === prt.id);
            const total = tick.reduce((a, b) => a + b.harga, 0);
            return (
              <div className="my-8" key={prt.id}>
                <div className="m-1 flex">
                  <p className="text-sm p-1 mr-2 w-[5%]">{i + 1}</p>
                  <div className="w-[95%] bg-stone-100 pb-3">
                    <div className="p-2">
                      <div className="flex items-center my-2">
                        <div className="">
                          <Image
                            src={prt.logo}
                            alt="logo"
                            width={50}
                            height={50}
                            className="w-[50px]"
                          />
                        </div>
                        <div className="mx-2">{prt.namaVendor}</div>
                      </div>
                      <div className="flex justify-between items-center text-sm border-slate-400 border-y-[1px] my-1">
                        <div className="">QTY : {tick.length}</div>
                        <div className="m-1 font-bold text-slate-600">
                          {rupiah.format(total)}
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <Link
                        href={`/documentation/vendor/akun?idVendor=${prt.id}`}
                      >
                        <div className="flex items-center text-[11px] italic self-start p-4 active:bg-blue-200">
                          Lihat Detail
                          <HiArrowLongRight
                            size={20}
                            className="mx-1 opacity-50"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TiketScannerPelunasPage;
