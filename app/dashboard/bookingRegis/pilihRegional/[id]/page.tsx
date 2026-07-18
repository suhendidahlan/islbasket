import React from "react";
import Link from "next/link";
import { kategoriRegional } from "@prisma/client";
import { getDataRegionalByIdKompetisi } from "@/components/dashboard/competition/regional/data";
import { TiArrowRight } from "react-icons/ti";

export const dynamic = "force-dynamic";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const regional = await getDataRegionalByIdKompetisi(params.id);

  return (
    <div className="">
      <div className="mx-4">
        <div className="text-[18px] laptop:text-[22px] mb-2">
          <div className="font-bold">PILIH REGIONAL</div>
        </div>
        <div className="flex even:bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[80%] px-2">Title</div>
          <div className="w-[10%] px-2">Go</div>
        </div>
        <div className="my-4">
          {regional.map((item: kategoriRegional, no: any) => (
            <div
              className="flex border-b text-sm items-center py-3 px-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[80%] px-2">
                <Link
                  href={`/dashboard/bookingRegis/listTeam?search=${item.id}`}
                >
                  {item.title}
                </Link>
              </div>
              <div className="w-[10%] px-2">
                <Link
                  href={`/dashboard/bookingRegis/listTeam?search=${item.id}`}
                >
                  <TiArrowRight size={20} className="text-stone-500" />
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
