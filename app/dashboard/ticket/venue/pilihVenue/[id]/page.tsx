import React from "react";
import Link from "next/link";
import { venue } from "@prisma/client";
import { getDataVenueByIdRegional } from "@/components/dashboard/competition/venue/data";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const venue = await getDataVenueByIdRegional(params.id);

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold">VENUE LIST</div>
        </div>
        <div className="my-4">
          {venue.map((item: venue, no: any) => (
            <div
              className="flex justify-around border-b mx-4 text-sm items-center p-1"
              key={item.id}
            >
              <div className="">{no + 1}</div>
              <Link href={`/dashboard/ticket/venue/${item.id}`}>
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
