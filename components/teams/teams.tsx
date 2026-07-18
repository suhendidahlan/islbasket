import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { team } from "@prisma/client";
import { FiArrowRight } from "react-icons/fi";

interface Props {
  teams: team[];
}

const ListTeam = async ({ teams }: Props) => {
  return (
    <div className="mb-4 laptop:grid laptop:grid-cols-4">
      {teams.map((item: team, no: any) => (
        <div
          className="flex items-center bg-stone-100 rounded-md m-2 p-2"
          key={item.id}
        >
          <div className="w-[15%] flex justify-center">
            <Link href={`/teams/${item.id}`}>
              <Image
                src={item.logo}
                alt=""
                width={100}
                height={100}
                className="rounded-t-md w-[35px] h-full"
              />
            </Link>
          </div>
          <div className="w-[60%]">
            <div className="font-bold mx-4 text-[14px]">
              <Link href={`/teams/${item.id}`}>{item.namaSekolah}</Link>
            </div>
            <div className="mx-4 text-[12px]">
              <Link href={`/teams/${item.id}`}>{item.namaTim}</Link>
            </div>
          </div>
          <Link href={`/teams/${item.id}`} className="">
            <FiArrowRight className="opacity-50" />
          </Link>
        </div>
      ))}
    </div>
  );
};

export default ListTeam;
