"use client";
import React, { useEffect, useState } from "react";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import {
  gambar,
  imageDokTrans,
  pertandingan,
  transaksi,
  vendorDok,
} from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import { rupiah, tanggal } from "@/components/pageComponent/intl/intl";
import { HiArrowLongLeft, HiArrowLongRight } from "react-icons/hi2";
import { TfiClose } from "react-icons/tfi";
import { VscEye } from "react-icons/vsc";
import { CiSearch } from "react-icons/ci";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import QRCodeImage from "@/components/pageComponent/qrcode/qrCodeImage";
import Navbar from "@/components/pageComponent/navbar/page";

const TiketScannerPelunasPage = () => {
  const params = useSearchParams();
  const idVendor = params.get("idVendor");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;

  const [logo, setLogo] = useState<gambar>();
  const [pertandingan, setPertandingan] = useState<pertandingan[]>([]);
  const [allItems, setAllItems] = useState<imageDokTrans[]>([]);
  const [transaksi, setTransaksi] = useState<transaksi[]>([]);
  const [vendor, setVendor] = useState<vendorDok>();

  const [revenue, setRevenue] = useState(0);
  const [myRev, setMyRev] = useState(0);
  const [panitiaRev, setPanitiaRev] = useState(0);
  const [akses, setAkses] = useState(true);
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setPertandingan(data.pertandingan);
          setAllItems(data.allItems);
          setTransaksi(data.transaksi);
          setSession(data.session);
          setVendor(data.vendor);
          setAkses(data.akses);
        });
    };
    fetching(`/api/dokumentasi/vendor/akun?idVendor=${idVendor}`);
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
  const [detailBut, setDetailBut] = useState(false);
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
          {role === "admin" && (
            <div className="bg-stone-100 text-center p-2 my-2 w-1/2 active:bg-green-100 mx-1">
              <Link
                href={`/documentation/admin?idRegional=${vendor?.idRegional}`}
                className="flex items-center justify-end"
              >
                <HiArrowLongLeft size={30} className="mx-1 opacity-50" />
                Back to List
              </Link>
            </div>
          )}
          <div className="bg-stone-100 text-center p-2 my-2 w-1/2 active:bg-green-100 mx-1">
            <Link
              href={`/documentation/vendor/akun/pictures?idVendor=${vendor?.id}`}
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
        <div className="flex justify-between">
          <div className="">
            <p className="text-xs text-slate-500 font-bold">Name :</p>
            <p className="text-sm italic">{vendor?.namaVendor}</p>
          </div>
          <div className="">
            <p className="text-xs text-slate-500 font-bold">ID :</p>
            <p className="text-sm italic">{vendor?.id}</p>
          </div>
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
          {pertandingan.map((prt: pertandingan, i: any) => {
            const tick = allItems.filter((dt) => dt.idPertandingan === prt.id);
            const total = tick.reduce((a, b) => a + b.harga, 0);
            return (
              <div className="my-8" key={prt.id}>
                <div className="m-1 flex">
                  <p className="text-sm p-1 mr-2 w-[5%]">{i + 1}</p>
                  <div className="w-[95%] bg-stone-100 pb-3">
                    <div className="p-2">
                      <div className="flex justify-center items-center">
                        <div className="flex justify-center">
                          <div className="mx-1">
                            <Image
                              src={prt.logoA || "/kosong.png"}
                              alt="logo"
                              width={30}
                              height={30}
                              className="w-[25px]"
                            />
                          </div>
                          <div className="my-2 mx-1 text-[12px] font-bold">
                            {prt.timA}
                          </div>
                        </div>
                        <div className="mx-2 font-bold">VS</div>
                        <div className="flex justify-center">
                          <div className="my-2 mx-1 text-[12px] font-bold">
                            {prt.timB}
                          </div>
                          <div className="mx-1">
                            <Image
                              src={prt.logoB || "/kosong.png"}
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
                          <p className="mx-1">{prt.tanggal}</p>
                          <p className="mx-1">|</p>
                          <p className="mx-1">{prt.venue}</p>
                          <p className="mx-1">|</p>
                          <p className="mx-1">{prt.nomorTanding}</p>
                        </div>
                      </div>
                      <div className="flex justify-between items-center text-sm border-slate-400 border-y-[1px] my-1">
                        <div className="">QTY : {tick.length}</div>
                        <div className="m-1 font-bold text-slate-600">
                          {rupiah.format(total)}
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div
                        className="flex items-center text-[11px] italic self-start p-4 active:bg-blue-200"
                        onClick={() => {
                          setDetailBut(true);
                          setFilTiket(tick);
                        }}
                      >
                        Lihat Detail Transaksi
                        <HiArrowLongRight
                          size={20}
                          className="mx-1 opacity-50"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div
          className={`${pertandingan.length > 0 ? `flex justify-center` : `hidden`}`}
        >
          <div
            onClick={() => {
              setDetailBut(true);
              setFilTiket(allItems);
            }}
            className="flex items-center text-[13px] italic self-start p-4 bg-green-100 active:bg-blue-200"
          >
            Lihat Semua Detail Transaksi
            <HiArrowLongRight size={20} className="mx-1 opacity-50" />
          </div>
        </div>
      </div>
      <div
        className={`${detailBut ? `opacity-100` : `-translate-x-full opacity-0`} fixed top-0 text-[18px] bg-white duration-300 delay-300 ease-out z-50 w-full h-screen`}
      >
        <div
          className="m-2 p-2 active:bg-blue-200"
          onClick={() => {
            setDetailBut(false);
            setButSearch(false);
            setSearchTrans("");
          }}
        >
          <TfiClose size={25} className={``} />
        </div>
        <div className="bg-stone-100 text-center p-2 my-2">
          Detail Transaction
        </div>
        <div className="my-5">
          <p className="mx-3 text-xs italic text-stone-400">
            Search by Name, Transaction ID, or Email.
          </p>
          <div className="flex mx-3 my-2 items-center">
            <div className="w-[70%]">
              <input
                type="text"
                placeholder="Search..."
                onChange={(e: any) => setSearchTrans(e.target.value)}
                className="shadow-md border border-[1px] border-slate-300 text-sm rounded-md text-center p-1 w-[90%]"
              />
            </div>
            <div className="w-[10%]" onClick={() => setButSearch(true)}>
              <CiSearch size={25} className="opacity-50" />
            </div>
            <div className="w-[20%] text-sm">
              <button
                className={`shadow-md text-white px-3 py-1 rounded-md ${searchTrans !== "" ? `bg-slate-800` : `bg-slate-500`}`}
                onClick={() => {
                  if (searchTrans !== "") {
                    setButSearch(true);
                  } else {
                    setButSearch(false);
                  }
                }}
              >
                Search
              </button>
            </div>
          </div>
        </div>
        <div className="m-2">
          <div className="flex text-xs text-slate-400 w-full border-b p-1">
            <p className="w-[10%]">No</p>
            <p className="w-[45%]">Nama</p>
            <p className="w-[10%]">Qty</p>
            <p className="w-[25%]">Total</p>
            <p className="w-[10%]">Action</p>
          </div>
          <div className="my-2 h-[700px] overflow-y-scroll">
            <div className="">
              {myResult.map((item, i) => {
                return (
                  <div className="flex text-sm my-1" key={item.id}>
                    <p className="w-[10%] text-slate-400">{i + 1}</p>
                    <div className="w-[45%]">{item.nama}</div>
                    <p className="w-[10%] text-center">{item.qty}</p>
                    <p className="w-[25%]">{rupiah.format(item.price)}</p>
                    <div className="w-[10%] flex justify-center">
                      <VscEye size={15} className="opacity-50" />
                    </div>
                  </div>
                );
              })}
            </div>
            {myResult.length == 0 && (
              <div className="text-center italic text-sm">
                Data Tidak Ditemukan.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TiketScannerPelunasPage;
