"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  hariKe,
  kategoriTiket,
  nomorSeat,
  nomorTanding,
  pertandingan,
  ticket,
  venueTiket,
} from "@prisma/client";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import { IoIosArrowUp, IoMdClose } from "react-icons/io";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/ticket/kategori/actions";
import {
  DeleteButtonKategoriTiket,
  SubmitButton,
} from "@/components/dashboard/ticket/kategori/button";
import { IoIosArrowDown } from "react-icons/io";
import { rupiah } from "@/components/pageComponent/intl/intl";

const CompetitionPage = () => {
  const params = useSearchParams();
  const idReg = params.get("idReg");
  const [hari, setHari] = useState<hariKe[]>([]);
  const [matches, setMatches] = useState<pertandingan[]>([]);
  const [allTickets, setAllTickets] = useState<ticket[]>([]);
  const [noTan, setNoTan] = useState<nomorTanding[]>([]);
  const [catTiket, setCatTiket] = useState<kategoriTiket[]>([]);
  const [seats, setSeats] = useState<nomorSeat[]>([]);
  const [venueTiket, setVenueTiket] = useState<venueTiket[]>([]);
  const [kodeKill, setKodeKill] = useState("");
  const [hover, setHover] = useState("");

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setHari(data.hari);
        setMatches(data.matches);
        setAllTickets(data.allTickets);
        setNoTan(data.noTan);
        setCatTiket(data.catTiket);
        setSeats(data.seats);
        setVenueTiket(data.venueTiket);
        setKodeKill(data.kill);
        setKlik(false);
        setButCreate(false);
        setIdKat("");
        setCatEdit("");
        setTitleSeat("");
        setQtySeat(0);
        setSubmitSeat("");
        setLoading(false);
        setResAdd("");
        setCatKill("");
        setResOn("");
        setButKill(false);
        setCodeKill("");
        setResFailedKill("");
        setSubmitKill("");
        setLoadKill(false);
      });
  };
  useEffect(() => {
    fetching(`/api/dashboard/ticket?idReg=${idReg}`);
  }, []);
  //
  const [klik, setKlik] = useState(false);
  const [myMatch, setMyMatch] = useState<pertandingan>();
  const [myCatTiket, setMyCatTiket] = useState<kategoriTiket[]>([]);
  const [myTicketAll, setMyTicketAll] = useState<ticket[]>([]);
  const [myTicketOn, setMyTicketOn] = useState<ticket[]>([]);
  const [myTicketOff, setMyTicketOff] = useState<ticket[]>([]);
  useEffect(() => {
    if (myMatch) {
      const kat = catTiket.filter((dt) => dt.idPertandingan === myMatch.id);
      setMyCatTiket(kat);
      const all = allTickets.filter((dt) => dt.idPertandingan === myMatch.id);
      setMyTicketAll(all);
      const on = allTickets.filter(
        (dt) => dt.idPertandingan === myMatch.id && dt.isActive == true,
      );
      setMyTicketOn(on);
      const off = allTickets.filter(
        (dt) => dt.idPertandingan === myMatch.id && dt.isActive == false,
      );
      setMyTicketOff(off);
    }
  }, [myMatch]);

  // create kategori tiket
  const [state, formAction] = useFormState(storeData, null);
  const [butCreate, setButCreate] = useState(false);
  useEffect(() => {
    if (state?.message === "success") {
      fetching(`/api/dashboard/ticket?idReg=${idReg}`);
    }
  }, [state]);

  // add seat
  const [idKat, setIdKat] = useState("");
  const [catEdit, setCatEdit] = useState("");
  const [titleSeat, setTitleSeat] = useState("");
  const [qtySeat, setQtySeat] = useState(0);
  const [submitSeat, setSubmitSeat] = useState("");
  const [loading, setLoading] = useState(false);
  const [resAdd, setResAdd] = useState("");

  useEffect(() => {
    const fetchAddSeat = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idKat, catEdit, titleSeat, qtySeat }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResAdd(data.res);
        });
    };
    if (submitSeat !== "") {
      fetchAddSeat(`/api/dashboard/ticket/addSeat`);
    }
  }, [submitSeat]);

  useEffect(() => {
    if (resAdd === "success") {
      fetching(`/api/dashboard/ticket?idReg=${idReg}`);
    }
  }, [resAdd]);

  //isActive
  const [catKill, setCatKill] = useState("");
  const [submitOn, setSubmitOn] = useState("");
  const [resOn, setResOn] = useState("");

  useEffect(() => {
    const idPer = myMatch ? myMatch.id : "";
    const fetchOn = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idPer, catKill }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResOn(data.res);
        });
    };
    if (catKill !== "") {
      fetchOn(`/api/dashboard/ticket/isActive`);
    }
  }, [catKill]);

  useEffect(() => {
    if (resOn === "success") {
      fetching(`/api/dashboard/ticket?idReg=${idReg}`);
    }
  }, [resOn]);

  //kill ticket
  const [butKill, setButKill] = useState(false);
  const [codeKill, setCodeKill] = useState("");
  const [resKill, setResKill] = useState("");
  const [resFailedKill, setResFailedKill] = useState("");
  const [submitKill, setSubmitKill] = useState("");
  const [loadKill, setLoadKill] = useState(false);
  useEffect(() => {
    const fetchKill = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResKill(data.res);
        });
    };
    if (submitKill !== "") {
      if (codeKill === kodeKill) {
        fetchKill(`/api/dashboard/ticket/killTicket?idPrtKill=${myMatch?.id}`);
      } else {
        setResFailedKill("Kode Kill Tidak Sesuai");
        setLoadKill(false);
        setSubmitKill("");
      }
    }
  }, [submitKill]);

  useEffect(() => {
    if (resKill === "success") {
      fetching(`/api/dashboard/ticket?idReg=${idReg}`);
    }
  }, [resKill]);

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4 border-b">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            SET UP TICKET
          </div>
        </div>
        <div className="laptop:flex laptop:justify-center">
          <div className="laptop:w-[80%]">
            {hari.map((item: hariKe) => {
              const match: pertandingan[] = matches.filter(
                (dt) => dt.idHari === item.id,
              );
              return (
                <div className="mb-5" key={item.id}>
                  <div className="flex justify-between items-center px-4 py-1 my-2">
                    <div className="font-bold text-sm laptop:text-[16px]">
                      {item.title}
                    </div>
                  </div>
                  <div className="">
                    {match.map((prt: pertandingan) => {
                      const nt = noTan.filter(
                        (dt) => dt.id === prt.idNomorTanding,
                      )[0];
                      return (
                        <div className="" key={prt.id}>
                          <div
                            className={
                              hover === prt.id
                                ? `mx-2 mb-3 hover:bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/90 to-90% cursor-pointer border-b`
                                : `mx-2 mb-3 cursor-pointer border-b`
                            }
                            onMouseEnter={() => setHover(prt.id)}
                            onMouseLeave={() => setHover("")}
                          >
                            <div className="flex items-center laptop:px-5">
                              <div
                                className={`${nt.warna} ${nt.textColor} w-[10%] text-[10px] laptop:text-[14px] rounded-md leading-[10px] p-1 m-1 text-center tracking-wider font-bold`}
                              >
                                {prt.nomorTanding}
                              </div>
                              <div className="w-[80%] flex items-center py-2 laptop:py-3">
                                <div className="flex items-center w-[42%]">
                                  <Link
                                    href={`/matches/result/${item.id}`}
                                    className={`w-[80%] text-end text-[11px] leading-[10px] px-2 text-center tracking-wide font-bold laptop:text-[15px] ${
                                      hover === prt.id
                                        ? `text-white`
                                        : `text-slate-800`
                                    }`}
                                  >
                                    {prt.timA}
                                  </Link>
                                  <div className="w-[20%] flex justify-center">
                                    <Image
                                      src={prt.logoA}
                                      alt=""
                                      width={100}
                                      height={100}
                                      className="w-[40px]"
                                    />
                                  </div>
                                </div>
                                <div className="w-[16%] text-center mx-2 font-bold">
                                  {prt.scoreA !== "-" || prt.scoreB !== "-" ? (
                                    <div className="text-[13px] laptop:text-[18px] leading-[11px] px-1 py-2 text-white rounded-md bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/90 to-90%">
                                      {prt.scoreA} - {prt.scoreB}
                                    </div>
                                  ) : (
                                    <div
                                      className={
                                        hover === prt.id
                                          ? `text-[11px] laptop:text-[16px] laptop:font-bold leading-[11px] p-1 laptop:p-2 border border-white text-white rounded-md`
                                          : `text-[11px] laptop:text-[16px] laptop:font-bold leading-[11px] p-1 laptop:p-2 border border-stone-300 rounded-md`
                                      }
                                    >
                                      {prt.pukul}
                                    </div>
                                  )}
                                </div>
                                <div className="flex items-center w-[42%]">
                                  <div className="w-[20%] flex justify-center">
                                    <Image
                                      src={prt.logoB}
                                      alt=""
                                      width={100}
                                      height={100}
                                      className="w-[40px]"
                                    />
                                  </div>
                                  <Link
                                    href={`/matches/result/${prt.id}`}
                                    className={`w-[80%] text-start text-[11px] leading-[10px] px-2 text-center tracking-wide font-bold laptop:text-[15px] ${
                                      hover === prt.id
                                        ? `text-white`
                                        : `text-slate-800`
                                    }`}
                                  >
                                    {prt.timB}
                                  </Link>
                                </div>
                              </div>
                              <div className="hidden laptop:flex laptop:text-[13px]/3">
                                <div className="italic">{prt.babak}</div>
                                <div className="">at {prt.venue}</div>
                              </div>
                              <div
                                onClick={() => {
                                  setKlik(true);
                                  setMyMatch(prt);
                                }}
                                className={`w-[10%] flex justify-center ${prt.tiketIsActive == true ? `bg-green-300` : `bg-red-300`}`}
                              >
                                <FiArrowRight
                                  size={20}
                                  className="opacity-50"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div
        className={`${
          klik ? `top-0 opacity-100` : `-top-[100%] opacity-0`
        } w-full bg-stone-500/80 fixed laptop:w-[80%] h-screen z-50 ease-out duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlik(!klik);
                setLoading(false);
                setIdKat("");
                setTitleSeat("");
                setQtySeat(0);
                setCatEdit("");
                setSubmitSeat("");
                setButKill(false);
                setCodeKill("");
                setResFailedKill("");
                setSubmitKill("");
                setLoadKill(false);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="mt-4 h-[700px] overflow-y-scroll">
            <p className="font-bold text-xl text-center bg-stone-100 rounded-md p-2">
              SET UP
            </p>
            <div className="">
              <div className="">
                <div className="">
                  <div className={`mx-2 mb-3 cursor-pointer border-b`}>
                    <div className="flex items-center laptop:px-5">
                      <div
                        className={`w-[20%] text-[10px] laptop:text-[14px] rounded-md leading-[10px] p-1 m-1 text-center tracking-wider font-bold`}
                      >
                        {myMatch?.nomorTanding}
                      </div>
                      <div className="w-[80%] flex justify-center laptop:justify-around items-center py-2 laptop:py-3">
                        <div className="flex items-center">{myMatch?.timA}</div>
                        <div className="">{myMatch?.pukul}</div>
                        <div className="flex items-center">{myMatch?.timB}</div>
                      </div>
                      <div className="hidden laptop:flex laptop:text-[13px]/3">
                        <div className="italic">{myMatch?.babak}</div>
                        <div className="">at {myMatch?.venue}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="">
              <div className="grid grid-cols-4 text-sm">
                <div className="text-center">
                  <p className="text-slate-500">Ticket Sold</p>
                  <p className="font-bold">{myTicketAll.length}</p>
                </div>
                <div className="text-center">
                  <p className="text-slate-500">Active</p>
                  <p className="text-green-600">{myTicketOn.length}</p>
                </div>
                <div className="text-center">
                  <p className="text-slate-600">Killed</p>
                  <p className="text-red-500">{myTicketOff.length}</p>
                </div>
                <div
                  className={`${butKill == true ? `bg-slate-200` : `bg-slate-800 text-white`} cursor-pointer p-1 text-center`}
                  onClick={() => setButKill(!butKill)}
                >
                  {butKill == true ? `close` : `Kill All`}
                </div>
              </div>
              {butKill ? (
                <div className="">
                  <div className="my-4 flex justify-center">
                    <input
                      type="text"
                      placeholder="Input Kill Code..."
                      className="bg-stone-100 p-1 text-center"
                      onChange={(e: any) => setCodeKill(e.target.value)}
                    />
                    <button
                      onClick={() => {
                        setSubmitKill("kill");
                        setLoadKill(true);
                      }}
                      className={`my-1 py-1 px-4 text-white bg-slate-800 ${loadKill == true ? `opacity-60` : ``}`}
                    >
                      {loadKill == true ? `Executing..` : `Execute`}
                    </button>
                  </div>
                  {resFailedKill !== "" && (
                    <div className="text-center text-sm italic text-red-500">
                      {resFailedKill}
                    </div>
                  )}
                </div>
              ) : (
                <></>
              )}
            </div>
            <div className="">
              <div className="flex justify-around items-center my-8">
                <p className="">Status :</p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div
                    onClick={() => {
                      setCatKill("on");
                    }}
                    className={`${myMatch?.tiketIsActive == true ? `bg-green-500 text-white font-bold` : ``} cursor-pointer p-2 rounded-md`}
                  >
                    ON
                  </div>
                  <div
                    onClick={() => {
                      setCatKill("off");
                    }}
                    className={`${myMatch?.tiketIsActive == false ? `bg-red-500 text-white font-bold` : ``} cursor-pointer p-2 rounded-md`}
                  >
                    OFF
                  </div>
                </div>
              </div>
            </div>
            <div className="border-y py-4">
              {myCatTiket.map((cat, no) => {
                const totalSeat = seats.filter(
                  (st) => st.idKategoriTiket === cat.id,
                );
                const onSale = totalSeat.filter((sl) => sl.isActive == true);
                const booked = totalSeat.filter((sl) => sl.isActive == false);
                const totalSeatNon = totalSeat[0];
                const nonJual = totalSeatNon ? totalSeatNon.jmlNonSeatJual : 0;
                const nonBeli = totalSeatNon ? totalSeatNon.jmlNonSeatBeli : 0;
                const totalNon = nonJual + nonBeli;
                return (
                  <div className="py-1 my-4" key={cat.id}>
                    <div className="flex items-center text-sm">
                      <div className="w-[30%] flex">
                        <div className="w-[20%]">{no + 1}</div>
                        <div className="w-[80%]">{cat.title}</div>
                      </div>
                      <div className="w-[60%]">
                        <div className="flex">
                          <div className="w-[40%]">
                            {rupiah.format(cat.harga)}
                          </div>
                          <div className="w-[30%]">{cat.seatCat}</div>
                          <div className="w-[30%] font-bold">
                            {cat.seatCat === "seat"
                              ? totalSeat.length
                              : totalNon}
                          </div>
                        </div>
                        <div className="flex mt-2">
                          <div className="w-[50%] flex bg-green-100">
                            <p>On Sale :</p>
                            <p className="ml-1">
                              {cat.seatCat === "seat" ? onSale.length : nonJual}
                            </p>
                          </div>
                          <div className="w-[50%] flex bg-red-100">
                            <p>Booked :</p>
                            <p className="ml-1">
                              {cat.seatCat === "seat" ? booked.length : nonBeli}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="w-[10%]">
                        <DeleteButtonKategoriTiket id={cat.id} />
                      </div>
                    </div>
                    <div className="text-center my-2">
                      <button
                        className="bg-stone-100 p-2 text-sm"
                        onClick={() => {
                          setIdKat(cat.id);
                          setCatEdit("add");
                          setLoading(false);
                        }}
                      >
                        Tambah Seat
                      </button>
                    </div>
                    <div className={`${idKat === cat.id ? `` : `hidden`} my-4`}>
                      <div className="flex justify-around text-sm">
                        <div className="w-[40%]">
                          <p>Title :</p>
                          <input
                            type="text"
                            className="bg-stone-100 text-center w-[100px]"
                            onChange={(e: any) => setTitleSeat(e.target.value)}
                          />
                        </div>
                        <div className="w-[40%]">
                          <p>Qty :</p>
                          <input
                            type="number"
                            className="bg-stone-100 text-center w-[100px]"
                            onChange={(e: any) => setQtySeat(e.target.value)}
                          />
                        </div>
                        <button
                          className={`w-[20%] text-white px-3 py-1 rounded-md ${loading == true ? `bg-slate-500` : `bg-slate-800`}`}
                          onClick={() => {
                            setSubmitSeat("submit");
                            setLoading(true);
                          }}
                        >
                          {loading == true ? `Adding..` : `Add`}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
              {myCatTiket.length == 0 && (
                <div className="my-10 text-center italic text-sm font-bold">
                  Belum Ada Ticket
                </div>
              )}
            </div>
            <div className="my-3">
              <div
                className="flex justify-around items-center active:bg-blue-300"
                onClick={() => setButCreate(!butCreate)}
              >
                <p>Create Ticket</p>
                {butCreate == false ? (
                  <IoIosArrowDown size={25} />
                ) : (
                  <IoIosArrowUp size={25} />
                )}
              </div>
            </div>
            <div className={`${!butCreate ? `hidden` : ``}`}>
              <div className="flex items-center justify-center br-slate-100">
                <div className="bg-white rounded-sm shadow p-8">
                  <h1 className="text-2xl font-bold mb-5">Create Ticket Cat</h1>
                  <form action={formAction}>
                    <input
                      type="text"
                      name="idPertandingan"
                      className="hidden"
                      defaultValue={myMatch?.id}
                    />
                    <div className="mb-4 pt-2">
                      <p className="text-sm p-1">Title :</p>
                      <input
                        type="text"
                        name="title"
                        className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                        placeholder="Title..."
                      />
                      <div aria-live="polite" aria-atomic="true">
                        <p className="text-sm text-red-500 mt-2">
                          {state?.error?.title}
                        </p>
                      </div>
                    </div>
                    <div className="mb-4 pt-2">
                      <p className="text-sm p-1">Harga :</p>
                      <input
                        type="number"
                        name="harga"
                        className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                        placeholder="Harga..."
                      />
                      <div aria-live="polite" aria-atomic="true">
                        <p className="text-sm text-red-500 mt-2">
                          {state?.error?.harga}
                        </p>
                      </div>
                    </div>
                    <div className="mb-4 pt-2">
                      <p>Warna BG :</p>
                      <select
                        name="warnaBg"
                        className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                      >
                        <option value="bg-sky-500">Sky</option>
                        <option value="bg-blue-500">Biru</option>
                        <option value="bg-green-500">Hijau</option>
                        <option value="bg-pink-500">Pink</option>
                        <option value="bg-red-500">Merah</option>
                        <option value="bg-stone-200">Stone</option>
                      </select>
                    </div>
                    <div className="mb-4 pt-2">
                      <p className="text-sm p-1">Text Color :</p>
                      <select name="textColor">
                        <option value="text-black">Black</option>
                        <option value="text-white">White</option>
                      </select>
                      <div aria-live="polite" aria-atomic="true">
                        <p className="text-sm text-red-500 mt-2">
                          {state?.error?.textColor}
                        </p>
                      </div>
                    </div>
                    <div className="mb-4 pt-2">
                      <p className="text-sm p-1">Grid Mobile :</p>
                      <select name="grid">
                        <option value="grid grid-cols-1">Col 1</option>
                        <option value="grid grid-cols-2">Cols 2</option>
                        <option value="grid grid-cols-3">Cols 3</option>
                        <option value="grid grid-cols-4">Cols 4</option>
                        <option value="grid grid-cols-5">Cols 5</option>
                        <option value="grid grid-cols-6">Cols 6</option>
                        <option value="grid grid-cols-7">Cols 7</option>
                        <option value="grid grid-cols-8">Cols 8</option>
                        <option value="grid grid-cols-9">Cols 9</option>
                        <option value="grid grid-cols-10">Cols 10</option>
                      </select>
                      <div aria-live="polite" aria-atomic="true">
                        <p className="text-sm text-red-500 mt-2">
                          {state?.error?.grid}
                        </p>
                      </div>
                    </div>
                    <div className="mb-4 pt-2">
                      <p className="text-sm p-1">Grid Laptop :</p>
                      <select name="gridLaptop">
                        <option value="laptop:grid grid-cols-1">Col 1</option>
                        <option value="laptop:grid grid-cols-2">Cols 2</option>
                        <option value="laptop:grid grid-cols-3">Cols 3</option>
                        <option value="laptop:grid grid-cols-4">Cols 4</option>
                        <option value="laptop:grid grid-cols-5">Cols 5</option>
                        <option value="laptop:grid grid-cols-6">Cols 6</option>
                        <option value="laptop:grid grid-cols-7">Cols 7</option>
                        <option value="laptop:grid grid-cols-8">Cols 8</option>
                        <option value="laptop:grid grid-cols-9">Cols 9</option>
                        <option value="laptop:grid grid-cols-10">
                          Cols 10
                        </option>
                      </select>
                      <div aria-live="polite" aria-atomic="true">
                        <p className="text-sm text-red-500 mt-2">
                          {state?.error?.gridLaptop}
                        </p>
                      </div>
                    </div>
                    <div className="mb-4 pt-2">
                      <p className="text-sm p-1">Grid Mobile :</p>
                      <select name="overflow">
                        <option value="overflow-none">None</option>
                        <option value="overflow-scroll">Scroll</option>
                      </select>
                      <div aria-live="polite" aria-atomic="true">
                        <p className="text-sm text-red-500 mt-2">
                          {state?.error?.overflow}
                        </p>
                      </div>
                    </div>
                    <div className="mb-4 pt-2">
                      <p>Venue Tiket</p>
                      <select
                        name="idVenueTiket"
                        className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                      >
                        {venueTiket.map((item: venueTiket) => (
                          <option value={item.id} key={item.id}>
                            {item.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="mb-4 pt-2">
                      <p>Seat Status :</p>
                      <select
                        name="seatCat"
                        className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                      >
                        <option value="seat">Seat</option>
                        <option value="non">Non Seat</option>
                      </select>
                    </div>
                    <div className="mb-4 pt-2">
                      <p>Pajak PPN :</p>
                      <select
                        name="isPajak"
                        className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                      >
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                    <div className="mb-4 pt-4">
                      <SubmitButton label="upload" />
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
