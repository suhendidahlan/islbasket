import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getDataKompetisi } from "@/components/dashboard/competition/data";
import { kompetisi } from "@prisma/client";

const CompetitionPage = async () => {
  const kompetisi = await getDataKompetisi();
  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold">
            PILIH KOMPETISI (VENUE TIKET)
          </div>
        </div>
        <div className="my-4">
          {kompetisi.map((item: kompetisi, no: any) => (
            <div
              className="flex justify-around border-b mx-4 text-sm items-center p-1"
              key={item.id}
            >
              <div className="">{no + 1}</div>
              <Image
                src={item.logo}
                alt=""
                width={100}
                height={100}
                className="rounded-t-md w-[50px] h-full"
              />
              <Link href={`/dashboard/ticket/venue/pilihRegional/${item.id}`}>
                {item.title}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
