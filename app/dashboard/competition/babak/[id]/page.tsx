import React from "react";
import Image from "next/image";
import Link from "next/link";
import { babak } from "@prisma/client";
import { getDataBabakByIdNomorTanding } from "@/components/dashboard/competition/babak/data";
import { DeleteButtonBabak } from "@/components/dashboard/competition/babak/button";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { BiEditAlt } from "react-icons/bi";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const babak = await getDataBabakByIdNomorTanding(params.id);

  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            BABAK LIST
          </div>
          <Link
            href={`/dashboard/competition/babak/create/${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[60%] px-2">Title</div>
          <div className="flex items-center justify-between w-[30%] px-2">
            Action
          </div>
        </div>
        <div className="my-4 w-full">
          {babak.map((item: babak, no: any) => (
            <div
              className="flex justify-around border-b text-sm items-center p-1"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1}</div>
              <div className="w-[60%] px-2">
                {item.jenis === "group" ? (
                  <Link href={`/dashboard/competition/groupStage/${item.id}`}>
                    {item.title}
                  </Link>
                ) : (
                  <Link href={`/dashboard/competition/knockOut/${item.id}`}>
                    {item.title}
                  </Link>
                )}
              </div>
              <div className="flex items-center justify-between w-[30%] p-1">
                <Link
                  href={`/dashboard/competition/babak/edit/${item.id}`}
                  className="text-sm bg-gray-50 rounded-bl-md w-full hover:bg-gray-100 text-center mx-1 flex justify-center"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonBabak id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
