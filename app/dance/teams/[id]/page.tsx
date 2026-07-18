import React from "react";
import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import { pemainDance } from "@prisma/client";
import bgImage1 from "@/public/bgimage1.jpg";
import { FiArrowRight } from "react-icons/fi";
import {
  getDataPemainDanceByIdTeam,
  getDataTeamDanceById,
} from "@/components/dashboard/dance/team/data";
import NavbarDance from "@/components/dance/navbar/navDance";
import { ImageEvent } from "@/components/pageComponent/image/event";

const TeamIdPage = async ({ params }: { params: { id: string } }) => {
  const team = await getDataTeamDanceById(params.id);
  if (!team) return redirect("/notFound");
  const session = await auth();
  const user = session?.user;
  const role = user ? user.role : "user";
  const pemain = await getDataPemainDanceByIdTeam(params.id);
  if (!pemain) return redirect("/notFound");
  return (
    <div className="">
      <NavbarDance data={user} role={role} />
      <div className="h-20"></div>
      <div className="my-10 laptop:flex laptop:justify-center">
        <div className="laptop:w-[60%]">
          <div
            style={{ backgroundImage: `url(${bgImage1.src})` }}
            className="bg-center bg-cover m-2 rounded-2xl overflow-hidden"
          >
            <div className="p-4 laptop:p-8 bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% h-full place-content-end">
              <Image
                src={team.logo}
                alt=""
                width={100}
                height={100}
                className="w-[60px]"
              />
              <div className="text-white font-bold mt-2 text-[18px]">
                {team.namaTim}
              </div>
              <div className="text-white text-[12px]">{team.namaSekolah}</div>
            </div>
          </div>
          <div className="flex justify-around items-center my-2 mx-4 bg-stone-100 rounded-xl py-2">
            <div className="mb-1 text-center">
              <p className="text-slate-500 text-xs">Total Poin :</p>
              <p className="font-bold text-2xl">{""}</p>
            </div>
            <div className="text-xs mb-1 text-center">
              <p className="text-slate-500">K-Vote :</p>
              <p className="font-bold bg-blue-100 rounded-md">{""}</p>
            </div>
            <div className="text-xs mb-1 text-center">
              <p className="text-slate-500">Public Vote :</p>
              <p className="font-bold bg-green-100 rounded-md">{""}</p>
            </div>
          </div>
          <div className="flex justify-between items-center bg-stone-100 rounded-md m-2 p-2">
            <div className="flex justify-center text-xs italic px-4">
              <Link href={`/supporter/klasemen/${team.id}`}>
                Lihat Nilai Selengkapnya
              </Link>
            </div>
            <Link href={``} className="">
              <FiArrowRight className="opacity-50" />
            </Link>
          </div>
          <div className="laptop:grid laptop:grid-cols-2 laptop:gap-5">
            <div className="m-4">
              <div className="font-bold border-b px-2 laptop:text-xl">
                Squads
              </div>
              <div className="m-4">
                {pemain.map((item: pemainDance) => (
                  <div className="flex items-center my-2" key={item.id}>
                    <Link href={`/supporter/teams/pemain/${item.id}`}>
                      <ImageEvent
                        src={item.keyFoto}
                        alt=""
                        width={100}
                        height={100}
                        myClass="w-[40px] laptop:w-[70px] rounded-md mb-1"
                      />
                    </Link>
                    <div className="ml-3">
                      <div className="font-bold text-[14px] laptop:text-[16px]">
                        <Link href={`/supporter/teams/pemain/${item.id}`}>
                          {item.nama}
                        </Link>
                      </div>
                      <div className="flex text-[13px] laptop:text-[15px]">
                        <div className="ml-2 text-stone-400">{""}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mx-4 my-8">
            <div className="font-bold border-b px-2 laptop:text-xl">
              Perform
            </div>
            <div className="grid grid-cols-1 mx-6 laptop:grid-cols-2 laptop:gap-5">
              <div className="">
                <iframe
                  className="my-2 rounded-lg w-full h-[200px] tablet:h-[430px] laptop:h-[360px]"
                  width="560"
                  height="290"
                  src={team?.performYt || ""}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamIdPage;
