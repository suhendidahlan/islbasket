import React from "react";
import Link from "next/link";
import { youtube } from "@prisma/client";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { BiEditAlt } from "react-icons/bi";
import { getDataYoutubeRegistrasi } from "@/components/dashboard/youtube/data";
import { DeleteButtonYoutube } from "@/components/dashboard/youtube/button";

export const dynamic = "force-dynamic";

const CompetitionPage = async () => {
  const paymentTutorial = await getDataYoutubeRegistrasi("payment");
  const formulir = await getDataYoutubeRegistrasi("formulir");

  return (
    <div className="">
      <ScrollToTop />
      <div className="laptop:mb-10">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            Payment Tutorial
          </div>
          <Link
            href={`/dashboard/youtube/create?kategori=registrasi&title=payment&link=registrasi`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[50%] px-2 laptop:px-4">Link</div>
          <div className="flex items-center justify-between w-[40%] px-2">
            Action
          </div>
        </div>
        <div className="my-4 laptop:mx-20">
          {paymentTutorial.map((item: youtube, no: any) => (
            <div
              className="flex even:bg-stone-100 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[50%] px-2 laptop:px-4">{item.kode}</div>
              <div className="flex items-center justify-between w-[40%] px-2">
                <Link
                  href={`/dashboard/youtube/edit?id=${item.id}&link=registrasi`}
                  className="text-sm w-full hover:bg-gray-100 text-center mx-1 flex justify-center"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonYoutube id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="laptop:mb-10">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            Formulir Tutorial
          </div>
          <Link
            href={`/dashboard/youtube/create?kategori=registrasi&title=formulir&link=registrasi`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[50%] px-2 laptop:px-4">Link</div>
          <div className="flex items-center justify-between w-[40%] px-2">
            Action
          </div>
        </div>
        <div className="my-4 laptop:mx-20">
          {formulir.map((item: youtube, no: any) => (
            <div
              className="flex even:bg-stone-100 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[50%] px-2 laptop:px-4">{item.kode}</div>
              <div className="flex items-center justify-between w-[40%] px-2">
                <Link
                  href={`/dashboard/youtube/edit?id=${item.id}&link=registrasi`}
                  className="text-sm w-full hover:bg-gray-100 text-center mx-1 flex justify-center"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonYoutube id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
