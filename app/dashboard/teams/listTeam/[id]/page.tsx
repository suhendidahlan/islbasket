import React from "react";
import Image from "next/image";
import Link from "next/link";
import { team } from "@prisma/client";
import { getDataTeamsByIdNomorTanding } from "@/components/dashboard/teams/data";
import { DeleteButtonTeam } from "@/components/dashboard/teams/button";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { BiEditAlt } from "react-icons/bi";
import {
  getDataOfficialsByIdTeam,
  getDataPlayersByIdTeam,
} from "@/components/dashboard/pemain/data";

const ListTeamPage = async ({ params }: { params: { id: string } }) => {
  const teams = await getDataTeamsByIdNomorTanding(params.id);
  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            TEAM LIST
          </div>
          <Link
            href={`/dashboard/teams/create/${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="overflow-x-scroll">
          <div className="flex bg-stone-100 text-sm items-center py-2 w-full font-bold">
            <div className="w-[10%] px-2 laptop:px-4">No</div>
            <div className="w-[10%]">Logo</div>
            <div className="w-[50%] laptop:w-[20%] px-2">Sekolah</div>
            <div className="w-[20%] px-2 laptop:block">Kode Akses</div>
            <div className="w-[10%] px-2 hidden laptop:block">Pemain</div>
            <div className="w-[10%] px-2 hidden laptop:block">Official</div>
            <div className="flex items-center justify-between w-[30%] laptop:w-[20%] px-2">
              Action
            </div>
          </div>
          <div className="my-4">
            {teams.map(async (item: team, no: any) => {
              const pemain = await getDataPlayersByIdTeam(item.id);
              const official = await getDataOfficialsByIdTeam(item.id);
              return (
                <div
                  className="flex border-b text-sm items-center px-1 py-3 w-full"
                  key={item.id}
                >
                  <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
                  <div className="w-[10%]">
                    <Image
                      src={item.logo}
                      alt=""
                      width={100}
                      height={100}
                      className="rounded-t-md w-[30px] h-full"
                    />
                  </div>
                  <div className="w-[50%] laptop:w-[20%] px-2">
                    <Link
                      href={`/dashboard/teams/pemain/listPemain/${item.id}`}
                    >
                      {item.namaSekolah}
                    </Link>
                  </div>
                  <div className="w-[20%] px-2 laptop:block">
                    {item.kodeAkses}
                  </div>
                  <div className="w-[10%] px-2 text-center hidden laptop:block">
                    {pemain.length}
                  </div>
                  <div className="w-[10%] px-2 text-center hidden laptop:block">
                    {official.length}
                  </div>
                  <div className="flex items-center justify-between w-[30%] laptop:w-[20%] px-2">
                    <Link
                      href={`/dashboard/teams/edit/${item.id}`}
                      className="w-full hover:opacity-50 mx-1 p-1 flex justify-center"
                    >
                      <BiEditAlt size={20} className="text-stone-500" />
                    </Link>
                    <DeleteButtonTeam id={item.id} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListTeamPage;
