import React from "react";
import Image from "next/image";
import Link from "next/link";
import { kategoriProdukSmt } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { getDataKategoriProdukSmt } from "@/components/dashboard/produkSmt/data";
import { DeleteButtonKategoriProdukSmt } from "@/components/dashboard/produkSmt/button";

export const dynamic = "force-dynamic";

const ProdukSmtPage = async () => {
  const kategoriProdukSmt = await getDataKategoriProdukSmt();
  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            Kategori Produk SMT LIST
          </div>
          <Link
            href={`/dashboard/produkSmt/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[10%]">Logo</div>
          <div className="w-[30%] px-2">Title</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {kategoriProdukSmt.map((item: kategoriProdukSmt, no: any) => (
            <div
              className="flex border-b mx-4 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[10%]">
                <Image
                  src={item.logo}
                  alt=""
                  width={100}
                  height={100}
                  className="rounded-t-md w-[50px] h-full"
                />
              </div>
              <div className="w-[30%] px-2">
                <Link href={`/dashboard/produkSmt/produkList/${item.id}`}>
                  {item.title}
                </Link>
              </div>
              <div className="flex items-center justify-between w-[20%] px-2">
                <Link
                  href={`/dashboard/produkSmt/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonKategoriProdukSmt id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProdukSmtPage;
