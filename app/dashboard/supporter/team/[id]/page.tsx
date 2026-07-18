import React from "react";
import Image from "next/image";
import Link from "next/link";
import { nilaiSup } from "@prisma/client";
import { getDataNilaiSupByIdBabak } from "@/components/dashboard/supporter/team/data";
import { DeleteButtonNilaiSup } from "@/components/dashboard/supporter/team/button";
import { getDataBabakSupById } from "@/components/dashboard/supporter/competition/babak/data";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { BiEditAlt } from "react-icons/bi";
import { ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const teams = await getDataNilaiSupByIdBabak(params.id);
  const title = await getDataBabakSupById(params.id);

  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            TEAMS LIST {title?.title}
          </div>
          <Link
            href={`/dashboard/supporter/team/create/${params.id}`}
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
          {teams.map((item: nilaiSup, no: any) => (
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
                  href={`/dashboard/supporter/team/pemain/listPemain/${item.id}`}
                >
                  {item.namaTim}
                </Link>
              </div>
              <div className="w-[20%] px-2">{item.sekolah}</div>
              <div className="w-[20%] px-2">{item.kode}</div>
              <div className="flex items-center justify-between w-[20%] px-2">
                <Link
                  href={`/dashboard/supporter/team/result/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <ArrowRight size={20} className="text-stone-500" />
                </Link>
                <Link
                  href={`/dashboard/supporter/team/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonNilaiSup id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
