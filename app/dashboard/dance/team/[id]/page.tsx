import React from "react";
import Image from "next/image";
import Link from "next/link";
import { teamDance } from "@prisma/client";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { BiEditAlt } from "react-icons/bi";
import { ArrowRight } from "lucide-react";
import { getDataTeamDanceByIdBabak } from "@/components/dashboard/dance/team/data";
import { getDataBabakDanceById } from "@/components/dashboard/dance/competition/babak/data";
import { DeleteButtonTeamDance } from "@/components/dashboard/dance/team/button";

export const dynamic = "force-dynamic";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const teams = await getDataTeamDanceByIdBabak(params.id);
  const title = await getDataBabakDanceById(params.id);

  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            TEAMS LIST {title?.title}
          </div>
          <Link
            href={`/dashboard/dance/team/create/${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[10%]">Logo</div>
          <div className="w-[20%] px-2">Team</div>
          <div className="w-[20%] px-2">Sekolah</div>
          <div className="w-[20%] px-2">Kode Akses</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {teams.map((item: teamDance, no: any) => (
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
              <div className="w-[20%] px-2">
                <Link
                  href={`/dashboard/dance/team/pemain/listPemain/${item.id}`}
                >
                  {item.namaTim}
                </Link>
              </div>
              <div className="w-[20%] px-2">{item.namaSekolah}</div>
              <div className="w-[20%] px-2">{item.kodeAkses}</div>
              <div className="flex items-center justify-between w-[20%] px-2">
                <Link
                  href={`/dashboard/dance/team/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonTeamDance id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
