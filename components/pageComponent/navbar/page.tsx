"use client";
import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft, FiMenu } from "react-icons/fi";
import { FaRegUserCircle, FaUserCircle } from "react-icons/fa";
import { RiSearch2Line } from "react-icons/ri";
import { IoIosArrowDown } from "react-icons/io";
import { FiArrowRight } from "react-icons/fi";
import { TfiClose } from "react-icons/tfi";
import { CiMenuBurger } from "react-icons/ci";
import { useEffect, useState } from "react";
import React from "react";
import { logOut } from "./sign-out";
import { gambar, User } from "@prisma/client";
import useDebounce from "../debounce/useDebounce";
import { ImagePemain } from "@/components/registration/pemain/imagePemain";
import { ImageUsers } from "../image/users";

interface Props {
  data: any;
  role: string | null;
}

const Navbar = ({ data, role }: Props) => {
  const [navbar, setNavbar] = useState(false);
  const [competNav, setCompetNav] = useState(false);
  const [transNav, setTransNav] = useState(false);
  const [compet, setCompet] = useState(false);
  const [transaksi, setTransaksi] = useState(false);
  const [logo, setLogo] = useState<gambar[]>([]);

  const [navLogoA, setNavLogoA] = useState<gambar>();
  const [navLogoB, setNavLogoB] = useState<gambar>();
  useEffect(() => {
    if (logo.length > 0) {
      setNavLogoA(logo[0]);
      setNavLogoB(logo[1]);
    }
  }, [logo]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setLogo(data.logo);
        });
    };
    fetching(`/api/picture/logo?search=navUtama`);
  }, []);

  // SHOW SCROLL
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const controlNavbar = () => {
    setShow(window.scrollY < lastScrollY);
    setLastScrollY(window.scrollY);
  };
  useEffect(() => {
    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);
  const { debounce } = useDebounce();
  const killShow = () => {
    setShow(true);
  };
  const debShow = debounce(killShow, 2000);
  useEffect(() => {
    debShow();
  }, [lastScrollY]);

  return (
    <>
      <nav
        className={`${show ? `translate-y-0 duration-300 ease-out` : `-translate-y-full`} px-2 laptop:px-1 py-5 flex bg-white text-xs justify-between laptop:justify-around items-center w-full z-50 fixed`}
      >
        <div
          className="mx-4 laptop:hidden active:bg-blue-200"
          onClick={() => {
            setNavbar(!navbar);
          }}
        >
          {navbar ? (
            <div>
              <TfiClose
                size={25}
                className={compet || transaksi ? "hidden" : "text-slate-900"}
              />
            </div>
          ) : (
            <div>
              <CiMenuBurger
                size={25}
                className={compet || transaksi ? "hidden" : "text-slate-900"}
              />
            </div>
          )}
        </div>
        <div
          className={`hover:opacity-60 duration-300 ease-out ${!navLogoA ? `-translate-y-full absolute` : ``}`}
        >
          <div className="">
            <Link href="/">
              <div
                className={`${navbar ? `opacity-100 duration-300 ease-out` : `-translate-y-full opacity-0 absolute`}`}
              >
                <Image
                  src={navLogoB?.image || "/kosong.png"}
                  alt=""
                  width={150}
                  height={150}
                  className={`w-auto`}
                  priority
                />
              </div>
              <div
                className={`${!navbar ? `opacity-100 duration-300 ease-out` : `-translate-y-full opacity-0 absolute`}`}
              >
                <Image
                  src={navLogoA?.image || "/kosong.png"}
                  alt=""
                  width={150}
                  height={150}
                  className={`w-auto`}
                  priority
                />
              </div>
            </Link>
          </div>
        </div>
        <div className="hidden laptop:flex laptop:justify-around laptop:text-[15px] laptop:m-4 laptop:items-center">
          {role === "admin" && (
            <Link href="/dashboard" className="mx-4 hover:text-slate-400">
              DASHB
            </Link>
          )}
          <Link href="/" className="mx-4 hover:text-slate-400">
            HOME
          </Link>
          <Link href="/news" className="mx-4 hover:text-slate-400">
            NEWS
          </Link>
          <div
            className="mx-4 cursor-pointer"
            onMouseEnter={() => setCompetNav(true)}
            onMouseLeave={() => setCompetNav(false)}
          >
            <div className="flex justify-center items-center hover:text-slate-400">
              <div className="">COMPETITION</div>
              <IoIosArrowDown size={20} className="text-slate-900" />
            </div>
            <div
              className={
                competNav ? "bg-stone-100 absolute px-4 py-2" : "hidden"
              }
            >
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link
                  href="/matches/pertandingan?search=first&day=all"
                  className=""
                >
                  Jadwal&Result
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/teams?search=first`} className="">
                  Teams
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/matches/standings?search=first`} className="">
                  Klasemen
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/matches/bagan?search=first`} className="">
                  Bagan
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/matches/topscorer?search=first`} className="">
                  Top Scorer
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/supporter`} className="">
                  Supporter
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/dance`} className="">
                  Dance
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/matches/regulation`} className="">
                  Regulation
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/documentation?search=first&day=all`} className="">
                  Dokumentasi
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/teams/referee?search=first`} className="">
                  Referee&Volunteer
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/registration/team?search=first`} className="">
                  Registrasi Tim
                </Link>
              </ul>
            </div>
          </div>
          <Link href="/ticket" className="mx-4 hover:text-slate-400">
            TICKETS
          </Link>
          <Link href={`/produkSmt`} className="mx-4 hover:text-slate-400">
            SHOP
          </Link>
          <Link href="/about" className="mx-4 hover:text-slate-400">
            ABOUT US
          </Link>
          {data && (
            <div className="flex">
              <div className="">
                <div
                  className="mx-4 hover:text-slate-400 font-bold cursor-pointer"
                  onClick={() => setTransNav(!transNav)}
                >
                  TRANSACTIONS
                </div>
                <div
                  className={
                    transNav ? "bg-stone-100 absolute px-4 py-2" : "hidden"
                  }
                >
                  <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                    <Link href="/transaksi/registrasi" className="">
                      Registrasi
                    </Link>
                  </ul>
                  <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                    <Link href={`/transaksi/tickets`} className="">
                      Tickets
                    </Link>
                  </ul>
                  <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                    <Link href={`/transaksi/dokumentasi`} className="">
                      Dokumentasi
                    </Link>
                  </ul>
                </div>
              </div>
              <Link
                href="/ticket/ticketing/mytickets"
                className="mx-4 hover:text-slate-400 font-bold"
              >
                MyTicket
              </Link>
            </div>
          )}
        </div>
        <div className="flex laptop:items-center">
          {/* <Link href="" className="px-4">
            <RiSearch2Line size={30} className="text-slate-900" />
          </Link> */}
          <Link href={data ? `/user/${data.id}` : `/login`} className="px-4">
            {/* {list > 0 && (
              <p className="bg-red-500 text-center rounded-lg px-1.5 py-0.5 text-white text-[10px] font-medium absolute bottom-5 right-5 laptop:bottom-7 laptop:right-36">
                {list}
              </p>
            )} */}
            <FaUserCircle
              size={30}
              className={`text-slate-900 laptop:${
                data ? "hidden" : "text-slate-900"
              }`}
            />
          </Link>
        </div>
        <div className="hidden laptop:flex">
          {data ? (
            <div className="laptop:flex laptop:items-center laptop:justify-around laptop:mx-2">
              <div className="mx-2 active:bg-blue-200">
                {data.image ? (
                  <Link href={`/user/${data.id}`}>
                    <div className="laptop:rounded-full laptop:w-[50px] laptop:h-[50px] laptop:overflow-hidden">
                      <ImageUsers
                        src={data.keyImage || "/user.jpg"}
                        alt="user image"
                        width={70}
                        height={70}
                        myClass="laptop:w-[50px]"
                      />
                    </div>
                  </Link>
                ) : (
                  <Link href={`/user/${data.id}`}>
                    <FaRegUserCircle size={30} className="laptop:mx-1" />
                  </Link>
                )}
              </div>
              <div
                className="active:bg-blue-200 laptop:mx-1 laptop:bg-slate-200 laptop:p-1 laptop:text-center laptop:font-bold laptop:rounded-md laptop:cursor-pointer"
                onClick={() => {
                  logOut();
                }}
              >
                Log Out
              </div>
            </div>
          ) : (
            <div className="flex justify-around items-center active:bg-blue-200">
              <Link href={`/login`}>
                <FaRegUserCircle size={30} className="mx-4" />
              </Link>
              <Link
                href={`/login`}
                className="bg-slate-200 text-[15px] p-2 rounded-md font-bold italic"
              >
                Login
              </Link>
            </div>
          )}
        </div>
      </nav>
      <div
        className={`${
          navbar ? `` : `-translate-x-full`
        } text-[18px] mt-20 px-8 py-4 bg-white h-screen w-screen duration-200 ease-out z-40 fixed`}
      >
        <div className="">
          {role === "admin" && (
            <ul className="my-3 flex justify-between">
              <Link
                href="/dashboard"
                className="active:bg-blue-200"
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
          )}
          <ul className="my-3 flex justify-between">
            <Link
              href="/"
              className="active:bg-blue-200"
              onClick={() => setNavbar(!navbar)}
            >
              HOME
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href="/news"
              className="active:bg-blue-200"
              onClick={() => setNavbar(!navbar)}
            >
              NEWS
            </Link>
            <Link href="/news" className="" onClick={() => setNavbar(!navbar)}>
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <div
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(!navbar);
              }}
            >
              COMPETITION
            </div>
            <div
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(!navbar);
              }}
            >
              <FiArrowRight className="opacity-50" />
            </div>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href={`/ticket`}
              className="active:bg-blue-200"
              onClick={() => setNavbar(!navbar)}
            >
              TICKETS
            </Link>
            <Link
              href="/ticket"
              className="active:bg-blue-200"
              onClick={() => setNavbar(!navbar)}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href={`/produkSmt?search=all`}
              className="active:bg-blue-200"
              onClick={() => setNavbar(!navbar)}
            >
              SHOP
            </Link>
            <Link
              href="/produkSmt?search=all"
              className=""
              onClick={() => setNavbar(!navbar)}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href="/about"
              className="active:bg-blue-200"
              onClick={() => setNavbar(!navbar)}
            >
              ABOUT US
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href="/streaming"
              className="active:bg-blue-200"
              onClick={() => setNavbar(!navbar)}
            >
              LIVESTREAMS
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <div
              className="active:bg-blue-200"
              onClick={() => {
                setTransaksi(!transaksi);
                setNavbar(!navbar);
              }}
            >
              TRANSACTIONS
            </div>
            <div
              className="active:bg-blue-200"
              onClick={() => {
                setTransaksi(!transaksi);
                setNavbar(!navbar);
              }}
            >
              <FiArrowRight className="opacity-50" />
            </div>
          </ul>
          {data && (
            <div>
              <ul className="my-3 flex justify-between">
                <Link
                  href={`/ticket/ticketing/mytickets`}
                  className="active:bg-blue-200"
                  onClick={() => setNavbar(!navbar)}
                >
                  MY TICKETS
                </Link>
                <div className="">
                  <Link href={`/ticket/ticketing/mytickets`}>
                    <FiArrowRight className="opacity-50 active:bg-blue-200" />
                  </Link>
                </div>
              </ul>
              <ul className="my-3 flex justify-between">
                <Link
                  href={`/user/${data.id}`}
                  className="active:bg-blue-200"
                  onClick={() => setNavbar(!navbar)}
                >
                  MY ACCOUNT
                </Link>
              </ul>
            </div>
          )}
        </div>
        {data ? (
          <div className="mt-10 flex justify-between items-center">
            <div className="flex justify-start items-center">
              {data.image ? (
                <Link
                  href={`/user/${data.id}`}
                  onClick={() => setNavbar(!navbar)}
                >
                  <div className="rounded-full w-[50px] h-[50px] overflow-hidden active:bg-blue-200">
                    <ImageUsers
                      src={data.keyImage || "/user.jpg"}
                      alt="user image"
                      width={50}
                      height={50}
                      myClass="rounded-xl w-[50px]"
                    />
                  </div>
                </Link>
              ) : (
                <Link
                  href={`/user/${data.id}`}
                  onClick={() => setNavbar(!navbar)}
                >
                  <FaRegUserCircle
                    size={30}
                    className="mx-4 active:bg-blue-200"
                  />
                </Link>
              )}
              <Link
                href={`/user/${data.id}`}
                className="p-2 italic text-sm font-medium active:bg-blue-200"
                onClick={() => setNavbar(!navbar)}
              >
                {data.name}
              </Link>
            </div>
            <div
              className="active:bg-blue-200 ml-1 text-sm font-bold bg-slate-100 p-1 text-center rounded-lg cursor-pointer"
              onClick={() => {
                logOut();
                setNavbar(!navbar);
              }}
            >
              Log Out
            </div>
          </div>
        ) : (
          <div className="mt-40 flex justify-between items-center">
            <div className="flex justify-start items-center active:bg-blue-200">
              <FaRegUserCircle size={30} className="mx-4" />
              <Link
                href="/login"
                className="p-2 italic text-sm font-medium"
                onClick={() => setNavbar(!navbar)}
              >
                Login
              </Link>
            </div>
          </div>
        )}
      </div>

      <div
        className={`${
          compet ? `` : `-translate-x-full`
        } text-[18px] mt-20 px-8 py-4 bg-white h-screen w-screen duration-200 ease-out z-40 fixed`}
      >
        <div className="">
          <ul className="my-3 flex justify-between">
            <Link
              href="/matches/pertandingan?search=first&day=all"
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              JADWAL & RESULT
            </Link>
            <div
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              <FiArrowRight className="opacity-50" />
            </div>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href={`/teams?search=first`}
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              TEAMS
            </Link>
            <Link
              href="/teams?search=first"
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href={`/matches/standings?search=first`}
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              KLASEMEN
            </Link>
            <Link
              href={`/matches/standings?search=first`}
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href={`/matches/bagan?search=first`}
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              BAGAN
            </Link>
            <Link
              href="/matches/bagan?search=first"
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href={`/matches/topscorer?search=first`}
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              TOP SCORER & VOTES
            </Link>
            <Link
              href="/matches/topscorer?search=first"
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href={`/dance`}
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              DANCE
            </Link>
            <Link
              href="/dance"
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href={`/supporter`}
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              SUPPORTER
            </Link>
            <Link
              href="/supporter"
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href={`/matches/regulation`}
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              REGULATION
            </Link>
            <Link
              href="/matches/regulation"
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>

          <ul className="my-3 flex justify-between">
            <Link
              href={`/documentation?search=first&day=all`}
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              DOKUMENTASI
            </Link>
            <Link
              href="/documentation?search=first&day=all"
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>

          <ul className="my-3 flex justify-between">
            <Link
              href={`/teams/referee?search=first`}
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              REFEREE & VOLUNTEER
            </Link>
            <Link
              href="/teams/referee?search=first"
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href={`/registration/team?search=first`}
              className="active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(false);
              }}
            >
              REGISTRASI TIM
            </Link>
            <Link href={`/registration/team?search=first`} className="">
              <FiArrowRight className="opacity-50 active:bg-blue-200" />
            </Link>
          </ul>
          <ul className="my-12 flex justify-between">
            <div
              className="bg-slate-200 p-2 active:bg-blue-200"
              onClick={() => {
                setCompet(!compet);
                setNavbar(!navbar);
              }}
            >
              <FiArrowLeft className="opacity-50 active:bg-blue-200" />
            </div>
          </ul>
        </div>
      </div>

      <div
        className={`${
          transaksi ? `` : `-translate-x-full`
        } text-[18px] mt-20 px-8 py-4 bg-white h-screen w-screen duration-200 ease-out z-40 fixed`}
      >
        <div className="mt-10">
          <ul className="my-3 flex justify-between">
            <Link
              href={data ? `/transaksi/tickets` : `/transaksi/tickets/login`}
              className="active:bg-blue-200"
              onClick={() => setTransaksi(false)}
            >
              TICKETS
            </Link>
            <Link
              href={data ? `/transaksi/tickets` : `/transaksi/tickets/login`}
              className="active:bg-blue-200"
              onClick={() => setTransaksi(false)}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href={data ? `/transaksi/dokumentasi` : `/login`}
              className="active:bg-blue-200"
              onClick={() => setTransaksi(false)}
            >
              DOKUMENTASI
            </Link>
            <Link
              href={data ? `/transaksi/dokumentasi` : `/login`}
              className="active:bg-blue-200"
              onClick={() => setTransaksi(false)}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href={data ? `/transaksi/registrasi` : `/login`}
              className="active:bg-blue-200"
              onClick={() => setTransaksi(false)}
            >
              REGISTRASI
            </Link>
            <Link
              href={data ? `/transaksi/registrasi` : `/login`}
              className="active:bg-blue-200"
              onClick={() => setTransaksi(false)}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-12 flex justify-between">
            <div
              className="bg-slate-200 p-2 active:bg-blue-200"
              onClick={() => {
                setTransaksi(!transaksi);
                setNavbar(!navbar);
              }}
            >
              <FiArrowLeft className="opacity-50 active:bg-blue-200" />
            </div>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;
