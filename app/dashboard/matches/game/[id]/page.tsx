import React from "react";
import Link from "next/link";
import { hariKe, pertandingan } from "@prisma/client";
import { getDataPertandinganByIdNomorTanding } from "@/components/dashboard/matches/game/data";
import { getDataHariByIdRegional } from "@/components/dashboard/competition/hari/data";
import { getDataNoTandingById } from "@/components/dashboard/competition/nomorTanding/data";
import { prisma } from "@/lib/prisma";
import MatchesList from "@/components/dashboard/matches/game/matches";
import ScrollToTop from "@/components/pageComponent/pageToTop";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const noTanding = await getDataNoTandingById(params.id);
  if (!noTanding) return null;
  const hari = await getDataHariByIdRegional(noTanding.idRegional);

  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            SET UP MATCHES
          </div>
          <Link
            href={`/dashboard/matches/game/create/${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="">
          <div className="">
            <div className="">
              {hari.map(async (item: hariKe) => {
                const match: pertandingan[] =
                  await prisma.pertandingan.findMany({
                    where: { idHari: item.id, idNomorTanding: params.id },
                  });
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
