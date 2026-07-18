"use client";
import Image from "next/image";
import Link from "next/link";
import { FiMenu } from "react-icons/fi";
import { FaRegUserCircle, FaUserCircle } from "react-icons/fa";
import { RiSearch2Line } from "react-icons/ri";
import { FiArrowRight } from "react-icons/fi";
import { FiX } from "react-icons/fi";
import { useEffect, useState } from "react";
import React from "react";
import { logOut } from "@/components/pageComponent/navbar/sign-out";
import { gambar, User } from "@prisma/client";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { TfiClose } from "react-icons/tfi";
import { CiMenuBurger } from "react-icons/ci";
import { ImagePemain } from "@/components/registration/pemain/imagePemain";
import { ImageUsers } from "@/components/pageComponent/image/users";

const NavbarSupporter = ({ data, role }: { data: any; role: string }) => {
  const [navbar, setNavbar] = useState(false);
  const [compet, setCompet] = useState(false);
  const [myTickets, setMyTickets] = useState(false);
  const [logo, setLogo] = useState<gambar[]>([]);

  const [navLogoA, setNavLogoA] = useState<gambar>();
  const [navLogoB, setNavLogoB] = useState<gambar>();
  useEffect(() => {
    if (logo.length > 0) {
      setNavLogoA(logo[2]);
      setNavLogoB(logo[3]);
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
          className="mx-4 laptop:hidden"
          onClick={() => {
            setNavbar(!navbar);
          }}
        >
          {navbar ? (
            <Link href="#">
              <TfiClose
                size={25}
                className={compet || myTickets ? "hidden" : "text-slate-900"}
              />
            </Link>
          ) : (
            <Link href="#">
              <CiMenuBurger
                size={25}
                className={compet || myTickets ? "hidden" : "text-slate-900"}
              />
            </Link>
          )}
        </div>
        <div className="hover:opacity-60">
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
        <div className="hidden laptop:flex laptop:justify-around laptop:text-[15px] laptop:m-4">
          {role === "admin" && (
            <Link href="/dashboard" className="mx-4 hover:text-slate-400">
              DASHB
            </Link>
          )}
          <Link href="/" className="mx-4 hover:text-slate-400">
            HOME
          </Link>
          <Link
            href="/supporter/klasemen?search=first"
            className="mx-4 hover:text-slate-400"
          >
            RESULT
          </Link>
          <Link
            href="/supporter/teams?search=first"
            className="mx-4 hover:text-slate-400"
          >
            TEAMS
          </Link>
          <Link
            href={`/matches/regulation`}
            className="mx-4 hover:text-slate-400"
          >
            REGULASI
          </Link>
          <Link
            href="/supporter/klasemen/vote?search=first"
            className="mx-4 hover:text-slate-400"
          >
            VOTE
          </Link>
          <Link
            href="/supporter/vote/coordinator"
            className="mx-4 hover:text-slate-400"
          >
            KOOOR. VOTE
          </Link>
          <Link
            href="/registration/supporter?search=first"
            className="mx-4 hover:text-slate-400"
          >
            REGISTRASI
          </Link>
        </div>
        <div className="flex laptop:items-center">
          <Link href={data ? `/user` : `/login`} className="px-4">
            {/* {list > 0 && (
              <p className="bg-red-500 text-center rounded-lg px-1.5 py-0.5 text-white text-[10px] font-medium absolute bottom-5 right-5 laptop:bottom-7 laptop:right-36">
                {list}
              </p>
            )} */}
            <FaUserCircle size={30} className="text-slate-900" />
          </Link>
        </div>
        <div className="hidden laptop:flex">
          {data ? (
            <div className="laptop:flex laptop:items-center laptop:justify-around laptop:mx-2">
              <div className="mx-2">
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
                  <Link href={`/user`}>
                    <FaRegUserCircle size={30} className="laptop:mx-1" />
                  </Link>
                )}
              </div>
              <div
                className="laptop:mx-1 laptop:bg-slate-200 laptop:p-1 laptop:text-center laptop:font-bold laptop:rounded-md laptop:cursor-pointer"
                onClick={() => {
                  logOut();
                }}
              >
                Log Out
              </div>
            </div>
          ) : (
            <div className="flex justify-around items-center">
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
        <div className="mt-6">
          {role === "admin" && (
            <ul className="my-3 flex justify-between">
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
          )}
          <ul className="my-3 flex justify-between">
            <Link
              href="/supporter"
              className=""
              onClick={() => setNavbar(!navbar)}
            >
              HOME
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link href="/" className="" onClick={() => setNavbar(!navbar)}>
              ISL FUTSAL
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href="/supporter/klasemen?search=first"
              className=""
              onClick={() => setNavbar(!navbar)}
            >
              RESULT
            </Link>
            <Link
              href="/supporter/klasemen?search=first"
              className=""
              onClick={() => setNavbar(!navbar)}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href="/supporter/teams?search=first"
              className=""
              onClick={() => setNavbar(!navbar)}
            >
              TEAMS
            </Link>
            <Link
              href="/supporter/teams?search=first"
              className=""
              onClick={() => setNavbar(!navbar)}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href={`/matches/regulation`}
              className=""
              onClick={() => setNavbar(!navbar)}
            >
              REGULASI
            </Link>
            <Link href="" className="" onClick={() => setNavbar(!navbar)}>
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href={`/supporter/klasemen/vote?search=first`}
              className=""
              onClick={() => setNavbar(!navbar)}
            >
              VOTE
            </Link>
            <Link
              href="/supporter/klasemen/vote?search=first"
              className=""
              onClick={() => setNavbar(!navbar)}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href={`/registration/supporter?search=first`}
              className=""
              onClick={() => setNavbar(!navbar)}
            >
              REGISTRASI SUPPORTER
            </Link>
            <Link
              href="/registration/supporter?search=first"
              className=""
              onClick={() => setNavbar(!navbar)}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>
          <ul className="my-3 flex justify-between">
            <Link
              href={`/supporter/vote/coordinator`}
              className=""
              onClick={() => setNavbar(!navbar)}
            >
              KOORDINATOR VOTE
            </Link>
            <Link
              href="/supporter/vote/coordinator"
              className=""
              onClick={() => setNavbar(!navbar)}
            >
              <FiArrowRight className="opacity-50" />
            </Link>
          </ul>

          {data && (
            <div>
              <ul className="my-3 flex justify-between">
                <Link
                  href={`/user/${data.id}`}
                  className="font-bold"
                  onClick={() => setNavbar(!navbar)}
                >
                  MY ACCOUNT
                </Link>
              </ul>
            </div>
          )}
        </div>
        {data ? (
          <div className="mt-40 flex justify-between items-center">
            <div className="flex justify-start items-center">
              {data.image ? (
                <Link
                  href={`/user/${data.id}`}
                  onClick={() => setNavbar(!navbar)}
                >
                  <div className="rounded-full w-[50px] h-[50px] overflow-hidden">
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
                  <FaRegUserCircle size={30} className="mx-4" />
                </Link>
              )}
              <Link
                href={`/user/${data.id}`}
                className="p-2 italic text-sm font-medium"
                onClick={() => setNavbar(!navbar)}
              >
                {data.name}
              </Link>
            </div>
            <div
              className="ml-1 text-sm font-bold bg-slate-100 p-1 text-center rounded-lg cursor-pointer"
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
            <div className="flex justify-start items-center">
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
    </>
  );
};

export default NavbarSupporter;
