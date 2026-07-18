"use client";
import React, { useEffect, useState } from "react";
import { FaInfo, FaRegLightbulb, FaYoutube } from "react-icons/fa";
import {
  MdFormatAlignLeft,
  MdOutlineGeneratingTokens,
  MdOutlinePersonRemoveAlt1,
  MdOutlineQrCodeScanner,
  MdOutlineWidgets,
} from "react-icons/md";
import { RiHomeSmileLine } from "react-icons/ri";
import { HiOutlineCurrencyDollar } from "react-icons/hi2";
import Link from "next/link";
import {
  imageDokTrans,
  pemain,
  produk,
  team,
  ticket,
  transaksi,
  User,
} from "@prisma/client";
import { MenuNavbar, MenuUtama } from "@/components/dashboard/menu/data";
import { LuCalendarDays, LuTicket, LuUsers } from "react-icons/lu";
import { PiNewspaperLight, PiUserSwitch } from "react-icons/pi";
import { FaClipboardUser } from "react-icons/fa6";
import { ImFilePicture } from "react-icons/im";
import { Session } from "inspector/promises";
import Image from "next/image";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { TfiClose } from "react-icons/tfi";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { TbDualScreen, TbScan, TbTruckDelivery } from "react-icons/tb";
import { FiEdit, FiShoppingBag } from "react-icons/fi";
import { IoIosFootball, IoIosResize } from "react-icons/io";
import { TbCategoryPlus } from "react-icons/tb";
import { GoLaw } from "react-icons/go";
import { CiCircleList } from "react-icons/ci";
import { BsInfoSquare } from "react-icons/bs";
import { GiDramaMasks, GiVerticalBanner } from "react-icons/gi";

const Dashboard = () => {
  const [session, setSession] = useState<Session>();
  const [users, setUsers] = useState<User[]>([]);
  const [allTransaksi, setAllTransaksi] = useState<transaksi[]>([]);
  const [tickets, setTickets] = useState<ticket[]>([]);
  const [dokumentasi, setDokumentasi] = useState<imageDokTrans[]>([]);
  const [teams, setTeams] = useState<team[]>([]);
  const [players, setPlayers] = useState<pemain[]>([]);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setUsers(data.users);
        setAllTransaksi(data.transaksi);
        setTickets(data.tickets);
        setTeams(data.teams);
        setPlayers(data.players);
        setDokumentasi(data.dokumentasi);
      });
  };

  useEffect(() => {
    fetching(`/api/dashboard`);
  }, []);

  //
  const [totalTrans, setTotalTrans] = useState(0);
  const [allPajak, setAllPajak] = useState(0);
  const [allReg, setAllReg] = useState(0);
  const [allTicket, setAllTicket] = useState(0);
  const [allDok, setAllDok] = useState(0);
  const [disc, setDisc] = useState(0);
  useEffect(() => {
    if (allTransaksi.length > 0) {
      const ttlTr = allTransaksi.reduce((acc, dt) => acc + dt.total, 0);
      setTotalTrans(ttlTr);
      const pjk = allTransaksi.reduce((acc, dt) => acc + dt.pajak, 0);
      setAllPajak(pjk);
      const allR = allTransaksi
        .filter((rg) => rg.jenisProduk === "registrasi")
        .reduce((acc, dt) => acc + dt.total, 0);
      setAllReg(allR);
      const allT = allTransaksi
        .filter((rg) => rg.jenisProduk === "ticket")
        .reduce((acc, dt) => acc + dt.total, 0);
      setAllTicket(allT);
      const allDk = allTransaksi
        .filter((rg) => rg.jenisProduk === "dokumentasi")
        .reduce((acc, dt) => acc + dt.total, 0);
      setAllDok(allDk);
      const discAll = allTransaksi.reduce((acc, dt) => acc + dt.disc, 0);
      setDisc(discAll);
    }
  }, [allTransaksi]);

  return (
    <div className="">
      <div className="text-center p-2 font-bold italic">WELCOME Admin</div>
      <div className="laptop:hidden">
        <div className="m-4 bg-stone-100 rounded-xl p-4">
          <div className="flex justify-between items-center my-2">
            <div className="">
              <p className="text-xs text-slate-500">Revenue</p>
              <div className="font-bold text-xl">
                {rupiah.format(totalTrans)}
              </div>
            </div>
            <div className="">
              <Link
                href={`/dashboard/transaksi`}
                className="bg-slate-800 text-white text-center rounded-xl py-1 px-8 text-sm shadow-md active:bg-blue-200"
              >
                See All
              </Link>
            </div>
          </div>
          <div className="my-4 grid grid-cols-3 gap-2">
            <div className="">
              <p className="text-xs text-slate-500">Registrasi</p>
              <div className="text-sm">{rupiah.format(allReg)}</div>
            </div>
            <div className="">
              <p className="text-xs text-slate-500">Ticketing</p>
              <div className="text-sm">{rupiah.format(allTicket)}</div>
            </div>
            <div className="">
              <p className="text-xs text-slate-500">Dokumentasi</p>
              <div className="text-sm">{rupiah.format(allDok)}</div>
            </div>
            <div className="">
              <p className="text-xs text-slate-500">Disc</p>
              <div className="text-sm">{rupiah.format(disc)}</div>
            </div>
            <div className="">
              <p className="text-xs text-slate-500">PPN</p>
              <div className="text-sm">{rupiah.format(allPajak)}</div>
            </div>
            <div className="">
              <p className="text-xs text-slate-500">Tickets Sold</p>
              <div className="text-sm">{tickets.length}</div>
            </div>
            <div className="">
              <p className="text-xs text-slate-500">Doc Sold</p>
              <div className="text-sm">{dokumentasi.length}</div>
            </div>
            <div className="">
              <p className="text-xs text-slate-500">Teams</p>
              <div className="text-sm">{teams.length}</div>
            </div>
            <div className="">
              <p className="text-xs text-slate-500">Players</p>
              <div className="text-sm">{players.length}</div>
            </div>
            <div className="">
              <p className="text-xs text-slate-500">Users</p>
              <div className="text-sm">{users.length}</div>
            </div>
          </div>
        </div>
        <div className="mx-8">
          {MenuUtama.map((item) => {
            const data = MenuNavbar.filter((dt) => dt.idMenu === item.id);
            return (
              <div className="m-1 w-full mb-5" key={item.id}>
                <div className="font-bold text-[16px] my-2">{item.title}</div>
                <div className="grid grid-cols-2 gap-2">
                  {data.map((item) => {
                    const size = 20;
                    return (
                      <div
                        className={`p-4 rounded-xl my-1 text-[16px] bg-stone-100 flex active:bg-blue-200`}
                        key={item.id}
                      >
                        {item.icon === "home" && (
                          <RiHomeSmileLine size={size} />
                        )}
                        {item.icon === "transactions" && (
                          <HiOutlineCurrencyDollar size={size} />
                        )}
                        {item.icon === "users" && <LuUsers size={size} />}
                        {item.icon === "artikel" && (
                          <PiNewspaperLight size={size} />
                        )}
                        {item.icon === "competition" && (
                          <FaRegLightbulb size={size} />
                        )}
                        {item.icon === "teams" && <PiUserSwitch size={size} />}
                        {item.icon === "hari" && <LuCalendarDays size={size} />}
                        {item.icon === "referee" && (
                          <MdOutlinePersonRemoveAlt1 size={size} />
                        )}
                        {item.icon === "supporter" && (
                          <GiVerticalBanner size={size} />
                        )}
                        {item.icon === "matches" && (
                          <IoIosFootball size={size} />
                        )}
                        {item.icon === "dance" && <GiDramaMasks size={size} />}
                        {item.icon === "infoRegis" && (
                          <BsInfoSquare size={size} />
                        )}
                        {item.icon === "bookingRegis" && (
                          <CiCircleList size={size} />
                        )}
                        {item.icon === "screening" && (
                          <TbDualScreen size={size} />
                        )}
                        {item.icon === "setupticket" && (
                          <LuTicket size={size} />
                        )}
                        {item.icon === "statistics" && (
                          <MdOutlineWidgets size={size} />
                        )}
                        {item.icon === "scanner" && (
                          <MdOutlineQrCodeScanner size={size} />
                        )}
                        {item.icon === "about" && <FaInfo size={size} />}
                        {item.icon === "board" && (
                          <FaClipboardUser size={size} />
                        )}
                        {item.icon === "payment" && <TbScan size={size} />}
                        {item.icon === "regulation" && <GoLaw size={size} />}
                        {item.icon === "formulir" && (
                          <MdFormatAlignLeft size={size} />
                        )}
                        {item.icon === "picture" && (
                          <ImFilePicture size={size} />
                        )}
                        {item.icon === "youtube" && <FaYoutube size={size} />}
                        {item.icon === "produkSmt" && (
                          <FiShoppingBag size={size} />
                        )}
                        <Link href={item.href} className="mx-1">
                          {item.title}
                        </Link>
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
  );
};

export default Dashboard;
