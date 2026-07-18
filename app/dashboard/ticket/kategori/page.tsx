import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getDataKompetisi } from "@/components/dashboard/competition/data";
import { kompetisi } from "@prisma/client";
import { TiArrowRight } from "react-icons/ti";

export const dynamic = "force-dynamic";

const CompetitionPage = async () => {
  const kompetisi = await getDataKompetisi();
  return (
    <div className="">
      <div className="mx-4">
        <div className="text-[18px] laptop:text-[22px] mb-2">
          <div className="font-bold">PILIH KOMPETISI</div>
        </div>
        <div className="flex even:bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[20%]">Logo</div>
          <div className="w-[60%] px-2">Title</div>
          <div className="w-[10%] px-2">Go</div>
        </div>
        <div className="my-4">
          {kompetisi.map((item: kompetisi, no: any) => (
            <div
              className="flex border-b text-sm items-center py-3 px-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[20%]">
                <Image
                  src={item.logo}
                  alt=""
                  width={100}
                  height={100}
                  className="rounded-md w-[50px] h-full"
                />
              </div>
              <div className="w-[60%] px-2">
                <Link
                  href={`/dashboard/ticket/kategori/pilihRegional/${item.id}`}
                >
                  {item.title}
                </Link>
              </div>
              <div className="w-[10%] px-2">
                <Link
                  href={`/dashboard/ticket/kategori/pilihRegional/${item.id}`}
                >
                  <TiArrowRight size={20} className="text-stone-500" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
