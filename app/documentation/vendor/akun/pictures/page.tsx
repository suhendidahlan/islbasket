"use client";
import React, { useEffect, useState } from "react";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import {
  gambar,
  imageDok,
  pemainDok,
  pertandingan,
  vendorDok,
} from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { HiArrowLongLeft, HiArrowLongRight } from "react-icons/hi2";
import { TfiClose } from "react-icons/tfi";
import Navbar from "@/components/pageComponent/navbar/page";
import { MdChecklist } from "react-icons/md";
import { AiOutlineCloseSquare } from "react-icons/ai";
import { ImageDok } from "@/components/pageComponent/image/dokumentasi";

const TiketScannerPelunasPage = () => {
  const params = useSearchParams();
  const idVendor = params.get("idVendor");
  const paramsRoute = useRouter();
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [akses, setAkses] = useState(true);
  const [logo, setLogo] = useState<gambar>();
  const [pertandingan, setPertandingan] = useState<pertandingan[]>([]);
  const [allItems, setAllItems] = useState<imageDok[]>([]);
  const [vendor, setVendor] = useState<vendorDok>();
  const [pemainDok, setPemainDok] = useState<pemainDok[]>([]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setPertandingan(data.pertandingan);
          setAllItems(data.allItems);
          setSession(data.session);
          setVendor(data.vendor);
          setPemainDok(data.pemainDok);
          setAkses(data.akses);
        });
    };
    fetching(`/api/dokumentasi/vendor/akun/pictures?idVendor=${idVendor}`);
  }, []);

  useEffect(() => {
    if (akses == false) {
      redirect(`/notFound`);
    }
  }, [akses]);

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
  const [fillItems, setFillItems] = useState<imageDok[]>([]);
  const [idFillPrt, setIdFillPrt] = useState("");

  //delete
  interface PropsDel {
    idItem: string;
  }
  [];
  const [itemDelFix, setItemDelFix] = useState<imageDok[]>([]);
  const [checking, setChecking] = useState("");
  const [submitDel, setSubmitDel] = useState("");
  const [resDel, setResDel] = useState("");
  const [allSigned, setAllSigned] = useState(false);
  useEffect(() => {
    if (allSigned == true) {
      setItemDelFix(fillItems);
    } else {
      setItemDelFix([]);
    }
  }, [allSigned]);
  useEffect(() => {
    if (checking !== "") {
      const idP = itemDelFix.filter((dt) => dt.id === checking);
      if (idP.length > 0) {
        const idNew = itemDelFix.filter((dt) => dt.id !== checking);
        setItemDelFix(idNew);
        setChecking("");
      } else {
        const ply = {
          idItem: checking,
        };
        const img = fillItems.filter((im) => im.id === checking)[0];
        setItemDelFix([...itemDelFix, img]);
        setChecking("");
      }
    }
  }, [checking]);

  useEffect(() => {
    const fetchDel = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ itemDelFix }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResDel(data.res);
        });
    };
    if (submitDel !== "") {
      fetchDel(`/api/dokumentasi/vendor/delete`);
    }
  }, [submitDel]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setPertandingan(data.pertandingan);
          setAllItems(data.allItems);
          setSession(data.session);
          setVendor(data.vendor);
          setPemainDok(data.pemainDok);
          setResDel("");
          setItemDelFix([]);
          setSubmitDel("");
        });
    };
    if (resDel === "success") {
      fetching(`/api/dokumentasi/vendor/akun/pictures?idVendor=${idVendor}`);
    }
  }, [resDel]);
  console.log(itemDelFix);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="p-3 pt-[100px]">
        <div className="w-full flex jutify-start items-center">
          <div className="bg-stone-100 text-center p-2 my-2 w-1/2 active:bg-green-100 mx-1">
            <Link
              href={`/documentation/vendor/akun?idVendor=${vendor?.id}`}
              className="flex items-center"
            >
              <HiArrowLongLeft size={30} className="mx-1 opacity-50" />
              Back To Account
            </Link>
          </div>
        </div>
        <div className="bg-stone-100 text-center p-2 my-2">
          All Our Pictures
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
        <div className="">
          {pertandingan.map((prt: pertandingan, i: any) => {
            const tick = allItems.filter((dt) => dt.idPertandingan === prt.id);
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
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div
                        className="flex items-center text-[11px] italic self-start p-4 active:bg-blue-200"
                        onClick={() => {
                          setDetailBut(true);
                          setFillItems(tick);
                          setIdFillPrt(prt.id);
                        }}
                      >
                        Lihat Detail Gambar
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
      </div>
      <div
        className={`${detailBut ? `opacity-100` : `-translate-x-full opacity-0`} fixed top-0 text-[18px] bg-white duration-300 delay-300 ease-out z-50 w-full h-screen`}
      >
        <div
          className="m-2 p-2 active:bg-blue-200"
          onClick={() => {
            setDetailBut(false);
          }}
        >
          <TfiClose size={25} className={``} />
        </div>
        <div
          className={`${itemDelFix.length > 0 ? `cursor-pointer` : `hidden`}`}
        >
          <div
            className={`${itemDelFix.length == fillItems.length ? `bg-blue-500 text-white` : ``} flex items-center mx-3 my-2`}
            onClick={() => {
              if (itemDelFix.length != fillItems.length) {
                setItemDelFix(fillItems);
              } else {
                if (itemDelFix.length == fillItems.length) {
                  setItemDelFix([]);
                } else {
                  setItemDelFix(itemDelFix);
                }
              }
            }}
          >
            <div className="">
              {itemDelFix.length == fillItems.length ? (
                <MdChecklist size={30} className="text-slate-600" />
              ) : (
                <AiOutlineCloseSquare size={30} className="text-slate-600" />
              )}
            </div>
            <div className="mx-2">
              {itemDelFix.length == fillItems.length
                ? `Semua ditandai`
                : `Tandai semua`}
            </div>
          </div>
        </div>
        {pemainDok.map((ply) => {
          const myPict = allItems.filter(
            (dt) => dt.idPemain === ply.id && dt.idPertandingan === idFillPrt,
          );
          return (
            <div className="" key={ply.id}>
              <div className="bg-stone-100 text-center p-2 my-2">
                by {ply.nama}
              </div>
              <div className="m-2 grid grid-cols-2 gap-2">
                {myPict.map((item) => {
                  const idItm = itemDelFix.filter((dt) => dt.id === item.id);
                  return (
                    <div
                      className={`${idItm.length > 0 ? `opacity-80 border-[2px] border-blue-700 rounded-md` : ``} text-sm my-1`}
                      key={item.id}
                      onClick={() => setChecking(item.id)}
                    >
                      <div className="">
                        <ImageDok
                          src={item?.keyGambar || "/user.jpg"}
                          alt="gambar"
                          width={330}
                          height={330}
                          myClass="w-[100%] rounded-md"
                        />
                      </div>
                      <div className="flex justify-between items-center my-1">
                        <div className="p-1 border-[1px] border-slate-300 rounded-md text-[13px] text-center">
                          {rupiah.format(item?.harga || 0)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
        <div className={`${itemDelFix.length > 0 ? `` : `hidden`}`}>
          <div className="text-center my-3">
            Item : {itemDelFix.length} gambar
          </div>
          <div
            onClick={() => setSubmitDel("del")}
            className={`${submitDel !== "" ? `opacity-50 italic` : ``} bg-slate-800 p-2 my-4 mx-10 rounded-md text-white text-center`}
          >
            <button>{submitDel !== "" ? `Deleting...` : `Delete`}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TiketScannerPelunasPage;
