"use client";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { FiX } from "react-icons/fi";
import { useState } from "react";
import { CiFilter } from "react-icons/ci";
import React from "react";
import { MenuNavbar, MenuUtama } from "@/components/dashboard/menu/data";

interface Props {
  id: number;
  idMenu: number;
  title: string;
  href: string;
  activeSegment: string;
  icon: string;
}
[];

const NavbarAdmin1 = () => {
  const [navbar, setNavbar] = useState(false);
  const [sub, setSub] = useState(false);
  const [subMenu, setSubMenu] = useState<Props[]>([]);
  const handleSub = (item: any) => {
    const list: any = MenuNavbar.filter((data) => {
      return data.idMenu === item;
    });
    setSubMenu(list);
  };
  return (
    <>
      <nav className="px-2 py-6 flex justify-end items-center bg-white text-xs md:justify-around w-full md:m-6 z-30 fixed">
        <div className="mx-4 md:hidden" onClick={() => setNavbar(!navbar)}>
          {navbar ? (
            <Link href="#">
              <FiX size={25} />
            </Link>
          ) : (
            <Link href="#">
              <CiFilter size={25} />
            </Link>
          )}
        </div>
        <p className="pr-4" onClick={() => setNavbar(!navbar)}>
          Filter Dashboard
        </p>
        <div className="hidden md:flex md:justify-around md:text-lg md:m-4">
          <Link href="/shop" className="mx-4 hover:text-slate-400">
            STORE
          </Link>
          <Link href="" className="mx-4 hover:text-slate-400">
            APPAREL
          </Link>
          <Link href={`/dashboard/icons`} className="mx-4 hover:text-slate-400">
            ITEMS HOMEPAGE
          </Link>
          <Link href="" className="mx-4 hover:text-slate-400">
            CATALOG
          </Link>
          <Link href="" className="mx-4 hover:text-slate-400">
            GALLERY/IMAGES
          </Link>
          <Link href="" className="mx-4 hover:text-slate-400">
            TRANSACTIONS
          </Link>
        </div>
      </nav>
      <div
        className={`${
          navbar ? `` : `-translate-x-full`
        } mt-20 px-8 py-4 bg-white h-screen w-screen duration-200 ease-out z-40 fixed`}
      >
        <div className="">
          {MenuUtama.map((item) => (
            <ul className="my-4 flex justify-between" key={item.id}>
              <div
                className=""
                onClick={() => {
                  setNavbar(!navbar);
                  setSub(!sub);
                  handleSub(item.id);
                }}
              >
                {item.title}
              </div>
              <div
                className=""
                onClick={() => {
                  setNavbar(!navbar);
                  setSub(!sub);
                }}
              >
                <FiArrowRight className="opacity-50" />
              </div>
            </ul>
          ))}
        </div>
      </div>
      <div
        className={`${
          sub ? `` : `-translate-x-full`
        } mt-20 px-8 py-4 bg-white h-screen w-screen duration-200 ease-out z-40 fixed`}
      >
        <div className="">
          {subMenu.map((item) => (
            <ul className="my-4 flex justify-between" key={item.id}>
              <Link href={item.href}>
                <div
                  className=""
                  onClick={() => {
                    setNavbar(false);
                    setSub(!sub);
                  }}
                >
                  {item.title}
                </div>
              </Link>
              <Link href={item.href}>
                <div
                  className=""
                  onClick={() => {
                    setNavbar(false);
                    setSub(!sub);
                  }}
                >
                  <FiArrowRight className="opacity-50" />
                </div>
              </Link>
            </ul>
          ))}
        </div>
      </div>
    </>
  );
};

export default NavbarAdmin1;
