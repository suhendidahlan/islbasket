import React from "react";
import Link from "next/link";
import { babakDance } from "@prisma/client";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { BiEditAlt } from "react-icons/bi";
import Image from "next/image";
import { getDataBabakDanceByIdKompetisi } from "@/components/dashboard/dance/competition/babak/data";
import { DeleteButtonBabakDance } from "@/components/dashboard/dance/competition/babak/button";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const babak = await getDataBabakDanceByIdKompetisi(params.id);

  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            BABAK LIST
          </div>
          <Link
            href={`/dashboard/dance/competition/babak/create/${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[20%]">Logo</div>
          <div className="w-[30%] px-2">Title</div>
          <div className="w-[10%] px-2">isActivePoster</div>
          <div className="flex items-center justify-between w-[30%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {babak.map((item: babakDance, no: any) => (
            <div
              className="flex justify-around border-b text-sm items-center p-1"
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
                <Link href={`/dashboard/dance/team/${item.id}`}>
                  {item.title}
                </Link>
              </div>
              <div
                className={
                  item.isVote == true
                    ? `w-[10%] px-2 text-green-500`
                    : `w-[10%] px-2 text-red-500`
                }
              >
                {item.isVote == true ? `on` : `off`}
              </div>
              <div className="flex items-center justify-between w-[30%] px-2">
                <Link
                  href={`/dashboard/dance/competition/babak/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonBabakDance id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
