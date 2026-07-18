import React from "react";
import Link from "next/link";
import { hariKe, nomorTanding, pertandingan } from "@prisma/client";
import { getDataNoTandingByIdRegional } from "@/components/dashboard/competition/nomorTanding/data";
import { getDataPertandinganByIdHari } from "@/components/dashboard/matches/game/data";
import { getDataHariByIdRegional } from "@/components/dashboard/competition/hari/data";
import ListMatchesSetUp from "@/components/dashboard/matches/game/listMatches";
import MatchesList from "@/components/dashboard/ticket/kategori/matches";
import { getDataPertandinganByIdHariTiketOn } from "@/components/dashboard/ticket/kategori/data";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const noTanding = await getDataNoTandingByIdRegional(params.id);
  const hari = await getDataHariByIdRegional(params.id);

  return (
    <div className="">
      <div className="mb-10">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            SET UP JADWAL
          </div>
        </div>
        <div className="my-4 grid grid-cols-4 gap-2">
          {noTanding.map((item: nomorTanding, no: any) => (
            <div className="text-white font-bold" key={item.id}>
              <div className="bg-blue-500 p-2 text-center rounded-md">
                <Link href={`/dashboard/matches/game/${item.id}`}>
                  {item.title}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="">
        <div className="flex justify-between m-4 border-b">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            JADWAL & RESULT
          </div>
        </div>
        <div className="">
          <div className="">
            <div className="">
              {hari.map(async (item: hariKe) => {
                const match: pertandingan[] =
                  await getDataPertandinganByIdHariTiketOn(item.id);
                return (
                  <div className="mb-5" key={item.id}>
                    <div className="px-4 py-1 my-2">
                      <div className="font-bold text-sm laptop:text-[16px]">
                        {item.title}
                      </div>
                    </div>
                    <div className="">
                      <MatchesList matches={match} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
