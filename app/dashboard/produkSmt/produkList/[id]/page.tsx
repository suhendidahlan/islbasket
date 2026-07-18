import React from "react";
import Image from "next/image";
import Link from "next/link";
import { produkSmt } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { getDataListProdukSmtByIdKategori } from "@/components/dashboard/produkSmt/produkList/data";
import { DeleteButtonProdukSmt } from "@/components/dashboard/produkSmt/produkList/button";

export const dynamic = "force-dynamic";

const ListProdukSmtPage = async ({ params }: { params: { id: string } }) => {
  const regional = await getDataListProdukSmtByIdKategori(params.id);

  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            PRODUCT LIST
          </div>
          <Link
            href={`/dashboard/produkSmt/produkList/create/${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[10%] px-2">image</div>
          <div className="w-[20%] px-2">Title</div>
          <div className="w-[10%] px-2">Harga</div>
          <div className="w-[10%] px-2">Disc</div>
          <div className="w-[10%] px-2">Label Disc</div>
          <div className="w-[10%] px-2">Status</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {regional.map((item: produkSmt, no: any) => (
            <div
              className="flex justify-around border-b text-sm items-center p-1"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[10%]">
                <Image
                  src={item.image1}
                  alt=""
                  width={100}
                  height={100}
                  className="rounded-t-md w-[50px] h-full"
                />
              </div>
              <div className="w-[20%] px-2">{item.title}</div>
              <div className="w-[10%] px-2">{item.harga}</div>
              <div className="w-[10%] px-2">{item.hargaDisc}</div>
              <div className="w-[10%] px-2">{item.discLabel}</div>
              <div className="w-[10%] px-2">{item.status}</div>
              <div className="flex items-center justify-between w-[20%] px-2">
                <Link
                  href={`/dashboard/produkSmt/produkList/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonProdukSmt id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ListProdukSmtPage;
