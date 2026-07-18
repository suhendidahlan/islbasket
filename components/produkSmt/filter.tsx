"use client";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { FiX } from "react-icons/fi";
import { useState } from "react";
import { CiFilter } from "react-icons/ci";
import { kategoriProdukSmt } from "@prisma/client";

const FilterProdukSmt = ({ kategori }: { kategori: kategoriProdukSmt[] }) => {
  const [navbar, setNavbar] = useState(false);
  return (
    <>
      <nav className="px-2 py-6 flex justify-end items-center bg-white text-xs md:justify-around w-full md:m-6">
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
          Filter Products
        </p>
        <div className="hidden md:flex md:justify-around md:text-lg md:m-4">
          {kategori.map((item: kategoriProdukSmt) => (
            <div className="" key={item.id}>
              <Link
                href={`/produkSmt?search=${item.id}`}
                className="mx-4 hover:text-slate-400"
              >
                {item.title}
              </Link>
            </div>
          ))}
        </div>
      </nav>
      {navbar ? (
        <div className="px-8 py-4 bg-white h-screen w-screen duration-200 ease-out fixed z-30">
          {kategori.map((item: kategoriProdukSmt) => (
            <div className="" key={item.id} onClick={() => setNavbar(false)}>
              <ul className="my-4 flex justify-between">
                <Link href={`/produkSmt?search=${item.id}`} className="">
                  {item.title}
                </Link>
                <FiArrowRight className="opacity-50" />
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <div className="px-8 py-4 -translate-x-full duration-200 ease-in bg-white h-screen fixed z-30">
          {kategori.map((item: kategoriProdukSmt) => (
            <div className="" key={item.id}>
              <ul className="my-4 flex justify-between">
                <Link href={`/produkSmt?search=${item.id}`} className="">
                  {item.title}
                </Link>
                <FiArrowRight className="opacity-50" />
              </ul>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default FilterProdukSmt;
