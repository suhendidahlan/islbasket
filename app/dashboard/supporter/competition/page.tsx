import React from "react";
import Image from "next/image";
import Link from "next/link";
import { kompetisiSup } from "@prisma/client";
import { getDataKompetisiSup } from "@/components/dashboard/supporter/competition/data";
import { DeleteButtonKompetisiSup } from "@/components/dashboard/supporter/competition/button";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";

export const dynamic = "force-dynamic";

const CompetitionPage = async () => {
  const kompetisi = await getDataKompetisiSup();
  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            COMPETITION LIST
          </div>
          <Link
            href={`/dashboard/supporter/competition/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[10%]">Logo</div>
          <div className="w-[40%] px-2">Title</div>
          <div className="w-[20%] px-2">Event</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {kompetisi.map((item: kompetisiSup, no: any) => (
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
              <div className="w-[40%] px-2">
                <Link
                  href={`/dashboard/supporter/competition/babak/${item.id}`}
                >
                  {item.title}
                </Link>
              </div>
              <div className="w-[20%] px-2">{item.mainComp}</div>
              <div className="flex items-center justify-between w-[20%] px-2">
                <Link
                  href={`/dashboard/supporter/competition/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonKompetisiSup id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
