import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getDataKompetisi } from "@/components/dashboard/competition/data";
import { dokumen, kompetisi } from "@prisma/client";
import { DeleteButton } from "@/components/dashboard/competition/button";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import {
  getDataContohFileRegis,
  getDataFormulir,
  getDataRegulasi,
} from "@/components/dashboard/dokumen/data";
import { DeleteButtonDokumen } from "@/components/dashboard/dokumen/button";

export const dynamic = "force-dynamic";

const CompetitionPage = async () => {
  const formulir = await getDataFormulir();
  const contohFile = await getDataContohFileRegis();
  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            FORMULIR LIST
          </div>
          <Link
            href={`/dashboard/formulir/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[10%]">Logo</div>
          <div className="w-[30%] px-2">Title</div>
          <div className="w-[10%] px-2">PDF</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {formulir.map((item: dokumen, no: any) => (
            <div
              className="flex border-b mx-4 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[10%]">
                <Image
                  src={item.gambar}
                  alt=""
                  width={100}
                  height={100}
                  className="rounded-t-md w-[50px] h-full"
                />
              </div>
              <div className="w-[30%] px-2">
                <Link href={`/dashboard/competition/regional/${item.id}`}>
                  {item.title}
                </Link>
              </div>
              <div className="w-[20%] px-2 italic underline text-blue-400">
                <Link href={item.filePdf}>Lihat PDF</Link>
              </div>
              <div className="flex items-center justify-between w-[20%] px-2">
                <Link
                  href={`/dashboard/regulation/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonDokumen id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            CONTOH FILE REGIS LIST
          </div>
          <Link
            href={`/dashboard/formulir/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[10%]">Logo</div>
          <div className="w-[30%] px-2">Title</div>
          <div className="w-[10%] px-2">PDF</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {contohFile.map((item: dokumen, no: any) => (
            <div
              className="flex border-b mx-4 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[10%]">
                <Image
                  src={item.gambar}
                  alt=""
                  width={100}
                  height={100}
                  className="rounded-t-md w-[50px] h-full"
                />
              </div>
              <div className="w-[30%] px-2">
                <Link href={`/dashboard/competition/regional/${item.id}`}>
                  {item.title}
                </Link>
              </div>
              <div className="w-[20%] px-2 italic underline text-blue-400">
                <Link href={item.filePdf}>Lihat PDF</Link>
              </div>
              <div className="flex items-center justify-between w-[20%] px-2">
                <Link
                  href={`/dashboard/regulation/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonDokumen id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
