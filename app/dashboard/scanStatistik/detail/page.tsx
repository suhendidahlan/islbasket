"use client";
import React, { useEffect, useState } from "react";
import TiketScannerPelunas from "@/components/pelunas/ticket/scan";
import { useRouter, useSearchParams } from "next/navigation";
import { gambar, Session, ticket, transaksi, User } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import { IoIosArrowRoundForward, IoMdClose } from "react-icons/io";
import { rupiah, tanggal } from "@/components/pageComponent/intl/intl";
import { HiArrowLongLeft, HiArrowLongRight } from "react-icons/hi2";
import { TfiClose } from "react-icons/tfi";
import { VscEye } from "react-icons/vsc";
import { CiSearch } from "react-icons/ci";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import QRCodeImage from "@/components/pageComponent/qrcode/qrCodeImage";

const TiketScannerPelunasPage = () => {
  const params = useSearchParams();
  const idUser = params.get("idUser");
  const paramsRoute = useRouter();
  const [session, setSession] = useState<any>();
  const [user, setUser] = useState<User>();
  const [pertandingan, setPertandingan] = useState<ticket[]>([]);
  const [transaksi, setTransaksi] = useState<transaksi[]>([]);
  const [transaksiRefund, setTransaksiRefund] = useState<transaksi[]>([]);
  const [allTicket, setAllTicket] = useState<ticket[]>([]);
  const [ticket, setTicket] = useState<ticket[]>([]);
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
          setSession(data.session);
          setUser(data.user);
          setPertandingan(data.pertandingan);
          setTransaksi(data.transaksi);
          setTransaksiRefund(data.transaksiRefund);
          setAllTicket(data.allTicket);
        });
    };
    fetching(`/api/dashboard/pelunas/detail?idUser=${idUser}`);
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
    const selTick = allTicket.filter((dt) => dt.statusBayar === "Lunas");
    setTicket(selTick);
  }, [transaksi]);

  // see detail
  interface newTrans {
    id: number;
    idTrans: string;
    idTicket: string;
    idPertandingan: string;
    nama: string;
    email: string;
    kategoriTiket: string;
    qty: number;
    price: number;
  }
  const [detailBut, setDetailBut] = useState(false);
  const [myTrans, setMyTrans] = useState<newTrans[]>([]);
  const [myResult, setMyResult] = useState<newTrans[]>([]);
  const [filTiket, setFilTiket] = useState<ticket[]>([]);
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
          const harga = qty.reduce((a, b) => a + b.total, 0);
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
            idTicket: ls.id,
            idPertandingan: ls.idPertandingan,
            nama,
            email,
            kategoriTiket: ls.kategoriTiket,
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

  // Refund Ticket
  const [myRefund, setMyRefund] = useState<newTrans>();
  const [myRefundMatch, setMyRefundMatch] = useState<ticket>();
  const [butView, setButView] = useState(false);
  const [idTransRef, setIdTransRef] = useState("");
  const [resRefund, setResRefund] = useState("");
  useEffect(() => {
    if (myRefund) {
      const myPrt = ticket.filter((dt) => dt.id === myRefund.idTicket)[0];
      setMyRefundMatch(myPrt);
    }
  }, [myRefund]);

  useEffect(() => {
    const fetchRefund = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResRefund(data.res);
        });
    };
    if (idTransRef !== "") {
      fetchRefund(`/api/pelunas/ticket/refund?idTrans=${idTransRef}`);
    }
  }, [idTransRef]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setUser(data.user);
          setPertandingan(data.pertandingan);
          setTransaksi(data.transaksi);
          setTransaksiRefund(data.transaksiRefund);
          setAllTicket(data.allTicket);
          setIdTransRef("");
          setResRefund("");
          setDetailBut(false);
          setButView(false);
        });
    };
    if (resRefund === "success") {
      fetching(`/api/dashboard/pelunas/detail?idUser=${idUser}`);
    }
  }, [resRefund]);

  //Kill Setor Ticket
  const [butSetor, setButSetor] = useState("");
  const [loadingSetor, setLoadingSetor] = useState(false);
  const [resSetor, setResSetor] = useState("");
  useEffect(() => {
    const dataSetor = {
      idUser: session?.user?.id,
      listTrans: myTrans,
    };
    const fetchSetor = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataSetor),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResSetor(data.res);
          setDetailBut(false);
          setButSetor("");
          setLoadingSetor(false);
        });
    };
    if (butSetor !== "") {
      fetchSetor(`/api/dashboard/pelunas/killSetor`);
    }
  }, [butSetor]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setUser(data.user);
          setPertandingan(data.pertandingan);
          setTransaksi(data.transaksi);
          setTransaksiRefund(data.transaksiRefund);
          setAllTicket(data.allTicket);
        });
    };
    if (resSetor === "success") {
      fetching(`/api/dashboard/pelunas/detail?idUser=${idUser}`);
    }
  }, [resSetor]);

  return (
    <div className="">
      <div
        className={`${detailBut ? `` : `-translate-x-full`} text-[18px] bg-white duration-200 ease-out z-40 fixed w-full h-screen`}
      >
        <div
          className="m-2 p-2 active:bg-blue-200"
          onClick={() => {
            setDetailBut(false);
            setButSearch(false);
            setSearchTrans("");
            setButSetor("");
            setLoadingSetor(false);
          }}
        >
          <TfiClose size={25} className={``} />
        </div>
        <div className="bg-stone-100 text-center p-2 my-2">
          Detail Transaction
        </div>
        <div className="text-center my-3">
          <button
            className={`text-white px-12 py-1 rounded-md ${loadingSetor == true ? `bg-slate-500` : `bg-slate-800`}`}
            onClick={() => {
              setButSetor("submit");
              setLoadingSetor(true);
            }}
          >
            {loadingSetor == true ? `Processing...` : `Setor`}
          </button>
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
                    <div
                      className="w-[45%]"
                      onClick={() => {
                        setButView(true);
                        setMyRefund(item);
                      }}
                    >
                      {item.nama}
                    </div>
                    <p className="w-[10%] text-center">{item.qty}</p>
                    <p className="w-[25%]">{rupiah.format(item.price)}</p>
                    <div
                      className="w-[10%] flex justify-center"
                      onClick={() => {
                        setButView(true);
                        setMyRefund(item);
                      }}
                    >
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
      <div className="p-6">
        <div className="bg-stone-100 text-center p-2 my-2">
          Detail Transaction Pelunas
        </div>
        <div className="flex justify-between">
          <div className="">
            <p className="text-xs text-slate-500 font-bold">Name :</p>
            <p className="text-sm italic">{user?.name}</p>
          </div>
          <div className="">
            <p className="text-xs text-slate-500 font-bold">ID :</p>
            <p className="text-sm italic">{user?.id}</p>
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
              <div className="">
                <p className="text-xs text-slate-500">Tickets Sold</p>
                <div className="text-sm">{ticket.length}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="">
          {pertandingan.map((prt: ticket, i: any) => {
            const tick = ticket.filter(
              (dt) => dt.idPertandingan === prt.idPertandingan,
            );
            const total = tick.reduce((a, b) => a + b.total, 0);
            const catTiket = tick.filter((obj, i, arr) => {
              return (
                arr.findIndex(
                  (dt) => dt.idKategoriTiket === obj.idKategoriTiket,
                ) === i
              );
            });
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
                    <div className="mx-2">
                      <div className="flex text-xs text-slate-400 w-full">
                        <p className="w-1/4">Cat</p>
                        <p className="w-1/4">Qty</p>
                        <p className="w-1/4">Price</p>
                        <p className="w-1/4">Total</p>
                      </div>
                      {catTiket.map((cat) => {
                        const qtyTik = tick.filter(
                          (tk) => tk.idKategoriTiket === cat.idKategoriTiket,
                        );
                        const totTik = qtyTik.reduce((a, b) => a + b.total, 0);
                        return (
                          <div className="flex text-xs w-full" key={cat.id}>
                            <p className="w-1/4">{cat.kategoriTiket}</p>
                            <p className="w-1/4">x {qtyTik.length}</p>
                            <p className="w-1/4">{rupiah.format(cat.harga)}</p>
                            <p className="w-1/4">{rupiah.format(totTik)}</p>
                          </div>
                        );
                      })}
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
              setFilTiket(ticket);
            }}
            className="flex items-center text-[13px] italic self-start p-4 bg-green-100 active:bg-blue-200"
          >
            Lihat Semua Detail Transaksi
            <HiArrowLongRight size={20} className="mx-1 opacity-50" />
          </div>
        </div>
      </div>
      <div
        className={`${
          butView ? `top-0 ease-out` : `-top-[100%] hidden ease-out`
        } w-full bg-stone-500/80 fixed laptop:w-[100%] h-screen overflow-y-scroll z-50 duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setButView(!butView);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="">
            <div className="bg-stone-100 text-center p-2 my-2">
              Transaction ID
            </div>
            <div className="">
              <div className="w-full bg-stone-100 pb-3">
                <div className="p-2">
                  <div className="flex justify-center items-center">
                    <div className="flex justify-center">
                      <div className="mx-1">
                        <Image
                          src={myRefundMatch?.logoA || "/kosong.png"}
                          alt="logo"
                          width={30}
                          height={30}
                          className="w-[25px]"
                        />
                      </div>
                      <div className="my-2 mx-1 text-[12px] font-bold">
                        {myRefundMatch?.timA}
                      </div>
                    </div>
                    <div className="mx-2 font-bold">VS</div>
                    <div className="flex justify-center">
                      <div className="my-2 mx-1 text-[12px] font-bold">
                        {myRefundMatch?.timB}
                      </div>
                      <div className="mx-1">
                        <Image
                          src={myRefundMatch?.logoB || "/kosong.png"}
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
                      <p className="mx-1">{myRefundMatch?.tanggal}</p>
                      <p className="mx-1">|</p>
                      <p className="mx-1">{myRefundMatch?.venue}</p>
                      <p className="mx-1">|</p>
                      <p className="mx-1">{myRefundMatch?.nomorTanding}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-sm border-slate-400 border-y-[1px] my-1">
                    <div className="">QTY : {myRefund?.qty}</div>
                    <div className="">Cat : {myRefund?.kategoriTiket}</div>
                    <div className="m-1 font-bold text-slate-600">
                      {rupiah.format(myRefund?.price || 0)}
                    </div>
                  </div>
                  <div className="m-3">
                    <div className="p-1">
                      <p className="text-slate-400 text-xs">Nama :</p>
                      <p className="text-sm">{myRefund?.nama}</p>
                    </div>
                    <div className="p-1">
                      <p className="text-slate-400 text-xs">Email :</p>
                      <p className="text-sm">{myRefund?.email}</p>
                    </div>
                  </div>
                </div>
                <div className="text-center my-8">
                  <button
                    className={`py-2 px-12 rounded-xl text-white ${idTransRef !== "" ? `bg-slate-600` : `bg-slate-800`}`}
                    onClick={() => {
                      setIdTransRef(myRefund?.idTrans || "");
                    }}
                  >
                    {idTransRef !== "" ? `Submitting...` : `Refund`}
                  </button>
                </div>
                <div className="text-center text-xs italic text-slate-500 my-8">
                  <p>
                    Transaksi akan berubah statusnya menjadi Refund. Pastikan
                    proses refund dilalukan sesuai SOP.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TiketScannerPelunasPage;
