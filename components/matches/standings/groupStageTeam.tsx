import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { klasemen } from "@prisma/client";

const GroupStageTeam = async ({ teamList }: { teamList: klasemen[] }) => {
  return (
    <div className="mb-4">
      <div className="flex justify-around mx-2 text-xs items-center px-1 py-2 rounded-t-md bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% text-white">
        <div className="flex justify-around items-center w-[50%] italic">
          <div className="">Rank</div>
          <div className="">Team</div>
        </div>
        <div className="flex justify-around items-center w-[50%]">
          <div className="">M</div>
          <div className="">GF</div>
          <div className="">GA</div>
          <div className="">GD</div>
          <div className="font-bold">Pts</div>
          <div className="hidden">C</div>
        </div>
      </div>
      {teamList.map((item: klasemen, no: any) => (
        <div
          className="flex justify-around mx-2 items-center px-1 py-2 odd:bg-stone-100"
          key={item.id}
        >
          <div className="flex justify-around items-center w-[50%]">
            <div className="w-[10%] p-1 text-xs laptop:text-[15px]">
              {no + 1}
            </div>
            <Image
              src={item.logo}
              alt=""
              width={100}
              height={100}
              className="w-[20%] laptop:w-[35px] p-1"
            />
            <Link
              href={`/teams/${item.idTeam}`}
              className="w-[70%] p-1 text-xs/3 laptop:text-[15px] laptop:font-bold tracking-wide"
            >
              {item.namaSekolah}
            </Link>
          </div>
          <div className="flex justify-around items-center text-xs laptop:text-[15px] w-[50%]">
            <div className="">{item.main}</div>
            <div className="">{item.golMasuk}</div>
            <div className="">{item.golBobol}</div>
            <div className="">{item.golMasuk - item.golBobol}</div>
            <div className="font-bold">{item.poin}</div>
            <div className="hidden">{item.akumulasiKartu}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GroupStageTeam;
