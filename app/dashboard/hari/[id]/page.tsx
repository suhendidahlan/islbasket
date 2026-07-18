import React from "react";
import Image from "next/image";
import Link from "next/link";
import { babak, hariKe } from "@prisma/client";
import { DeleteButtonHari } from "@/components/dashboard/competition/hari/button";
import { getDataHariByIdRegional } from "@/components/dashboard/competition/hari/data";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { BiEditAlt } from "react-icons/bi";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const hariKe = await getDataHariByIdRegional(params.id);

  return (
    <div className="">
      <ScrollToTop />
      <div className="mx-2">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            DAY / HARI KE-
          </div>
          <Link
            href={`/dashboard/hari/create/${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[60%] px-2">Title</div>
          <div className="flex items-center justify-between w-[30%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {hariKe.map((item: hariKe, no: any) => (
            <div
              className="flex justify-around border-b text-sm items-center px-1 py-3"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[60%] px-2">{item.title}</div>
              <div className="flex items-center justify-between w-[30%] px-2">
                <Link
                  href={`/dashboard/hari/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonHari id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
