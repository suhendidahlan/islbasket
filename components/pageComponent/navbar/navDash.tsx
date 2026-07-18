"use client";
import Image from "next/image";
import Link from "next/link";
import { IoIosArrowDown } from "react-icons/io";
import { useEffect, useState } from "react";
import React from "react";
import { gambar } from "@prisma/client";
import { TfiClose } from "react-icons/tfi";
import { CiMenuBurger } from "react-icons/ci";

const NavbarDashboard = () => {
  const [navbar, setNavbar] = useState(false);
  const [competNav, setCompetNav] = useState(false);
  const [compet, setCompet] = useState(false);
  const [myTickets, setMyTickets] = useState(false);
  const [transaksi, setTransaksi] = useState(false);
  const [logo, setLogo] = useState<gambar[]>([]);
  const [navLogoA, setNavLogoA] = useState<gambar>();
  useEffect(() => {
    if (logo.length > 0) {
      setNavLogoA(logo[0]);
    }
  }, [logo]);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setLogo(data.logo);
      });
  };
  useEffect(() => {
    fetching(`/api/picture/logo?search=navUtama`);
  }, []);

  return (
    <>
      <nav className="px-2 laptop:px-2 py-6 flex bg-white text-xs justify-between laptop:justify-start laptop:items-center items-center w-full z-50 fixed">
        <div
          className="mx-4 laptop:hidden"
          onClick={() => {
            setNavbar(!navbar);
          }}
        >
          {navbar ? (
            <Link href="#">
              <TfiClose
                size={25}
                className={compet || transaksi ? "hidden" : "text-slate-900"}
              />
            </Link>
          ) : (
            <Link href="#">
              <CiMenuBurger
                size={25}
                className={compet || transaksi ? "hidden" : "text-slate-900"}
              />
            </Link>
          )}
        </div>
        <div className="hover:opacity-60 laptop:w-[20%] laptop:flex laptop:justify-center">
          <div className="">
            <Link href="/">
              <Image
                src={navLogoA?.image || "/kosong.png"}
                alt=""
                width={150}
                height={150}
                className="w-auto"
                priority
              />
            </Link>
          </div>
        </div>
        <div className="hidden laptop:flex laptop:justify-start laptop:text-[15px] laptop:m-4 laptop:items-center laptop:w-[80%]">
          <Link href="/" className="mx-4 hover:text-slate-400">
            HOME
          </Link>
          <Link href="/news" className="mx-4 hover:text-slate-400">
            NEWS
          </Link>
          <div
            className="mx-4"
            onMouseEnter={() => setCompetNav(true)}
            onMouseLeave={() => setCompetNav(false)}
          >
            <div className="flex justify-center items-center hover:text-slate-400">
              <Link href="" className="">
                COMPETITION
              </Link>
              <IoIosArrowDown size={20} className="text-slate-900" />
            </div>
            <div
              className={
                competNav ? "bg-stone-100 absolute px-4 py-2" : "hidden"
              }
            >
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href="/matches/pertandingan" className="">
                  Jadwal&Result
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/teams`} className="">
                  Teams
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/matches/standings`} className="">
                  Klasemen
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/matches/bagan`} className="">
                  Bagan
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/matches/topscorer`} className="">
                  Top Scorer
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/supporter`} className="">
                  Supporter
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/gallery`} className="">
                  Dance
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/gallery`} className="">
                  Documentation
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/gallery`} className="">
                  Regulation
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/registration/team`} className="">
                  Registrasi Tim
                </Link>
              </ul>
            </div>
          </div>
          <Link href="/ticket" className="mx-4 hover:text-slate-400">
            TICKETS
          </Link>
          <Link href={`/shop`} className="mx-4 hover:text-slate-400">
            SHOP
          </Link>
          <Link href="/about" className="mx-4 hover:text-slate-400">
            ABOUT US
          </Link>
        </div>
      </nav>
      <div
        className={`${
          navbar ? `` : `-translate-x-full`
        } text-[18px] mt-20 px-8 py-4 bg-white h-screen w-screen duration-200 ease-out z-40 fixed`}
      >
        <div className="">
          <ul className="my-4 flex justify-between">
            <Link
              href="/dashboard"
              className=""
              onClick={() => setNavbar(!navbar)}
            >
              DASHBOARD
            </Link>
            <Link
              href="/dashboard"
              className=""
              onClick={() => setNavbar(!navbar)}
            ></Link>
          </ul>
          <ul className="my-4 flex justify-between">
            <Link href="/" className="" onClick={() => setNavbar(!navbar)}>
              HOME
            </Link>
          </ul>
        </div>
      </div>
    </>
  );
};

export default NavbarDashboard;
