"use client";
import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft, FiMenu } from "react-icons/fi";
import { FaRegUserCircle, FaUserCircle } from "react-icons/fa";
import { RiSearch2Line } from "react-icons/ri";
import { HiShoppingBag } from "react-icons/hi2";
import { FiArrowRight } from "react-icons/fi";
import { FiX } from "react-icons/fi";
import { useState } from "react";
import React from "react";
import { logOut } from "@/components/pageComponent/navbar/sign-out";

const NavbarTiket = ({ data, role }: { data: any; role: string }) => {
  const [navbar, setNavbar] = useState(false);
  const [compet, setCompet] = useState(false);
  const [myTickets, setMyTickets] = useState(false);

  return (
    <>
      <nav className="px-2 laptop:px-1 py-6 flex text-xs justify-between laptop:justify-around laptop:items-center w-full z-50 fixed bg-gradient-to-t from-blue-700 from-10% via-sky-600 via-30% to-indigo-500 to-90%">
        <div
          className="mx-4 laptop:hidden"
          onClick={() => {
            setNavbar(!navbar);
          }}
        >
          {navbar ? (
            <Link href="#">
              <FiX
                size={25}
                className={compet || myTickets ? "hidden" : "text-white"}
              />
            </Link>
          ) : (
            <Link href="#">
              <FiMenu
                size={25}
                className={compet || myTickets ? "hidden" : "text-white"}
              />
            </Link>
          )}
        </div>
        <div className="hover:opacity-60">
          <Link href="/">
            <Image src="/sbkxsbc.png" alt="" width={150} height={150} />
          </Link>
        </div>
        <div className="hidden laptop:flex laptop:justify-around laptop:text-[15px] laptop:m-4">
          {role === "admin" && (
            <Link href="/dashboard" className="mx-4 hover:text-slate-400">
              DASHB
            </Link>
          )}
          <Link href="/shop" className="mx-4 hover:text-slate-400">
            NEWS
          </Link>
          <Link href="/custom" className="mx-4 hover:text-slate-400">
            COMPETITION
          </Link>
          <Link href="/ticket" className="mx-4 hover:text-slate-400">
            TICKETS
          </Link>
          <Link href={`/catalog`} className="mx-4 hover:text-slate-400">
            SHOP
          </Link>
          <Link href="" className="mx-4 hover:text-slate-400">
            ABOUT US
          </Link>
          {data && (
            <div>
              <Link
                href="/products/checkout/transaksi"
                className="mx-4 hover:text-slate-400"
              >
                TRANSACTIONS
              </Link>
              <Link href="/user" className="mx-4 hover:text-slate-400">
                ME
              </Link>
            </div>
          )}
        </div>
        <div className="flex laptop:items-center">
          <Link href="" className="px-4">
            <RiSearch2Line size={30} className="text-slate-900" />
          </Link>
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
                {data.user.image ? (
                  <Link href={`/user`}>
                    <div className="laptop:rounded-full laptop:w-[50px] laptop:h-[50px] laptop:overflow-hidden">
                      <Image
                        src={data.user.image}
                        alt="user image"
                        width={70}
                        height={70}
                        className="laptop:w-[50px]"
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
      {navbar ? (
        <div className="mt-20 px-8 py-4 bg-white h-screen w-screen duration-200 ease-out z-40 fixed">
          <div className="">
            {role === "admin" && (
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
            )}
            <ul className="my-4 flex justify-between">
              <Link
                href="/news"
                className=""
                onClick={() => setNavbar(!navbar)}
              >
                HOME
              </Link>
              <Link
                href="/shop"
                className=""
                onClick={() => setNavbar(!navbar)}
              >
                <FiArrowRight className="opacity-50" />
              </Link>
            </ul>
            <ul className="my-4 flex justify-between">
              <div
                className=""
                onClick={() => {
                  setCompet(!compet);
                }}
              >
                RESULT
              </div>
              <Link
                href="/supportive/result"
                className=""
                onClick={() => {
                  setCompet(!compet);
                }}
              >
                <FiArrowRight className="opacity-50" />
              </Link>
            </ul>
            <ul className="my-4 flex justify-between">
              <Link
                href={`/supportive/klasemen`}
                className=""
                onClick={() => setNavbar(!navbar)}
              >
                KLASEMEN
              </Link>
              <Link
                href="/supportive/klasemen"
                className=""
                onClick={() => setNavbar(!navbar)}
              >
                <FiArrowRight className="opacity-50" />
              </Link>
            </ul>
            <ul className="my-4 flex justify-between">
              <Link
                href={`/supportive/result/vote`}
                className=""
                onClick={() => setNavbar(!navbar)}
              >
                VOTE
              </Link>
              <Link
                href="/supportive/result/vote"
                className=""
                onClick={() => setNavbar(!navbar)}
              >
                <FiArrowRight className="opacity-50" />
              </Link>
            </ul>
            <ul className="my-4 flex justify-between">
              <Link
                href={`/catalog`}
                className=""
                onClick={() => setNavbar(!navbar)}
              >
                REGULASI
              </Link>
              <Link href="" className="" onClick={() => setNavbar(!navbar)}>
                <FiArrowRight className="opacity-50" />
              </Link>
            </ul>

            {data && (
              <div>
                <ul className="my-4 flex justify-between">
                  <Link
                    href={`/ticket/transaksi`}
                    className=""
                    onClick={() => setNavbar(!navbar)}
                  >
                    TRANSACTIONS
                  </Link>
                </ul>
                <ul className="my-4 flex justify-between">
                  <div
                    className=""
                    onClick={() => {
                      setMyTickets(!myTickets);
                      setNavbar(!navbar);
                    }}
                  >
                    MY TICKETS
                  </div>
                  <div
                    className=""
                    onClick={() => {
                      setMyTickets(!myTickets);
                      setNavbar(!navbar);
                    }}
                  >
                    <FiArrowRight className="opacity-50" />
                  </div>
                </ul>
                <ul className="my-4 flex justify-between">
                  <Link
                    href={`/user`}
                    className=""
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
                {data.user.image ? (
                  <Link href={`/user`} onClick={() => setNavbar(!navbar)}>
                    <div className="rounded-full w-[50px] h-[50px] overflow-hidden">
                      <Image
                        src={data.user.image}
                        alt="user image"
                        width={50}
                        height={50}
                        className="rounded-xl w-[50px]"
                      />
                    </div>
                  </Link>
                ) : (
                  <Link href={`/user`} onClick={() => setNavbar(!navbar)}>
                    <FaRegUserCircle size={30} className="mx-4" />
                  </Link>
                )}
                <Link
                  href={`/user`}
                  className="p-2 italic text-sm font-medium"
                  onClick={() => setNavbar(!navbar)}
                >
                  {data.user.name}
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
      ) : (
        <div className="mt-20 px-8 py-4 -translate-x-full duration-200 ease-in bg-white h-screen fixed z-40">
          <ul className="my-4 flex justify-between">
            <Link href="" className="">
              HOME
            </Link>
            <FiArrowRight className="opacity-50" />
          </ul>
          <ul className="my-4 flex justify-between">
            <Link href="" className="">
              RESULT
            </Link>
            <FiArrowRight className="opacity-50" />
          </ul>
          <ul className="my-4 flex justify-between">
            <Link href="" className="">
              KLASEMEN
            </Link>
            <FiArrowRight className="opacity-50" />
          </ul>
          <ul className="my-4 flex justify-between">
            <Link href="" className="">
              VOTE
            </Link>
            <FiArrowRight className="opacity-50" />
          </ul>
          <ul className="my-4 flex justify-between">
            <Link href="" className="">
              REGULASI
            </Link>
          </ul>
          {data && (
            <div>
              <ul className="my-4 flex justify-between">
                <Link href="" className="">
                  TRANSACTIONS
                </Link>
                <FiArrowRight className="opacity-50" />
              </ul>
              <ul className="my-4 flex justify-between">
                <Link href="" className="">
                  MY TICKETS
                </Link>
                <FiArrowRight className="opacity-50" />
              </ul>
              <ul className="my-4 flex justify-between">
                <Link href="" className="">
                  MY ACCOUNT
                </Link>
                <FiArrowRight className="opacity-50" />
              </ul>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default NavbarTiket;
