import React from "react";
import Image from "next/image";
import Link from "next/link";
import { pertandingan } from "@prisma/client";
import { getDataPertandingan } from "@/components/dashboard/matches/game/data";
import { FiArrowRight } from "react-icons/fi";
import { auth } from "@/auth";
import NavbarTiket from "@/components/ticket/navbar/navbarTiket";
import FilterMatches from "@/components/matches/pertandingan/filter";
import { getDataPertandinganTiketOn } from "@/components/dashboard/ticket/kategori/data";

const CompetitionPage = async () => {
  const match = await getDataPertandinganTiketOn();
  const session = await auth();
  const role: any = session?.user.role;

  return (
    <div className="">
      <NavbarTiket data={session} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="bg-[url(/SBC.2025-102.jpg)] bg-center bg-cover w-screen">
        <div className="bg-gradient-to-t from-blue-700/90 from-10% via-sky-600/75 via-30% to-indigo-500/90 to-90% h-full pb-10">
          <div className="pt-8 text-center text-white mb-4">
            <p className="text-sm tracking-[5px]">OFFICIAL</p>
            <p className="font-bold tracking-[8px] text-2xl">TICKETING</p>
          </div>
          {/* <div className="text-white">
            <FilterMatches regional={} />
          </div> */}
          {match.map((item: pertandingan) => (
            <div
              className="bg-stone-800/90 mx-4 my-2 px-2 py-4 rounded-xl"
              key={item.id}
            >
              <div className="text-white flex justify-center items-center">
                <div className="text-center">
                  <div className="flex justify-center">
                    <Link href={`/teams/${item.idTeamA}`}>
                      <Image
                        src={item.logoA}
                        alt="logo"
                        width={100}
                        height={100}
                        className="w-[50px]"
                      />
                    </Link>
                  </div>
                  <div className="my-2 text-[13px] font-bold">{item.timA}</div>
                </div>
                <div className="mx-2 font-bold text-xl">VS</div>
                <div className="text-center">
                  <div className="flex justify-center">
                    <Link href={`/teams/${item.idTeamB}`}>
                      <Image
                        src={item.logoB}
                        alt="logo"
                        width={100}
                        height={100}
                        className="w-[50px]"
                      />
                    </Link>
                  </div>
                  <div className="my-2 text-[13px] font-bold">{item.timB}</div>
                </div>
              </div>
              <div className="flex justify-center items-center">
                <p className="text-slate-600">----------</p>
                <p className="text-white text-[12px] mx-4">
                  {item.nomorTanding}
                </p>
                <p className="text-slate-600">----------</p>
              </div>
              <div className="text-center text-white py-1">
                <div className="flex justify-center text-[12px]">
                  <p className="mx-1">{item.tanggal}</p>
                  <p className="mx-1">|</p>
                  <p className="mx-1">{item.venue}</p>
                </div>
                <p className="text-xl font-bold my-1">{item.pukul}</p>
              </div>
              <div className="mx-8 rounded-md text-white bg-gradient-to-l from-blue-700/90 from-10% via-sky-600/75 via-30% to-indigo-500/90 to-90% flex justify-center p-2">
                <Link
                  href={`/ticket/nonUser/${item.id}`}
                  className="tracking-[4px]"
                >
                  BELI TICKET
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
