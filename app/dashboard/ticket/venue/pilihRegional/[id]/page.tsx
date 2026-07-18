import React from "react";
import Image from "next/image";
import Link from "next/link";
import { kategoriRegional } from "@prisma/client";
import { getDataRegionalByIdKompetisi } from "@/components/dashboard/competition/regional/data";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const regional = await getDataRegionalByIdKompetisi(params.id);

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold">REGIONAL LIST</div>
        </div>
        <div className="my-4">
          {regional.map((item: kategoriRegional, no: any) => (
            <div
              className="flex justify-around border-b mx-4 text-sm items-center p-1"
              key={item.id}
            >
              <div className="">{no + 1}</div>
              <Link href={`/dashboard/ticket/venue/pilihVenue/${item.id}`}>
                {item.title}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
