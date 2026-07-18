import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getDataKompetisi } from "@/components/dashboard/competition/data";
import { kompetisi } from "@prisma/client";
import { DeleteButton } from "@/components/dashboard/competition/button";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";

export const dynamic = "force-dynamic";

const CompetitionPage = async () => {
  const kompetisi = await getDataKompetisi();
  // const [kompetisi, setKompetisi] = useState<kompetisi[]>([]);
  // const fetching = async (url: string) => {
  //   await fetch(url, { cache: "no-store" })
  //     .then((res) => {
  //       return res.json();
  //     })
  //     .then((data) => {
  //       setKompetisi(data.kompetisi);
  //     });
  // };
  // useEffect(() => {
  //   fetching(`/api/dashboard/kompetisi`);
  // }, []);
  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            COMPETITION LIST
          </div>
          <Link
            href={`/dashboard/competition/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="overflow-x-scroll">
          <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 w-full font-bold">
            <div className="w-[10%] px-2 laptop:px-4">No</div>
            <div className="w-[10%]">Logo</div>
            <div className="w-[30%] px-2">Title</div>
            <div className="w-[20%] px-2">Sub Title</div>
            <div className="w-[10%] px-2">Poster</div>
            <div className="flex items-center justify-between w-[20%] px-2">
              Action
            </div>
          </div>
          <div className="my-4">
            {kompetisi.map((item: kompetisi, no: any) => (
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
                  <Link href={`/dashboard/competition/regional/${item.id}`}>
                    {item.title}
                  </Link>
                </div>
                <div className="w-[20%] px-2">{item.subTitle}</div>
                <div
                  className={
                    item.isActivePoster === "on"
                      ? `w-[10%] px-2 text-green-500`
                      : `w-[10%] px-2 text-red-500`
                  }
                >
                  {item.isActivePoster}
                </div>
                <div className="flex items-center justify-between w-[20%] px-2">
                  <Link
                    href={`/dashboard/competition/edit/${item.id}`}
                    className="w-full hover:opacity-50 mx-1 p-1"
                  >
                    <BiEditAlt size={20} className="text-stone-500" />
                  </Link>
                  <DeleteButton id={item.id} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
