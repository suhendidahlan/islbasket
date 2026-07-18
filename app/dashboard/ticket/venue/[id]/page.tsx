import React from "react";
import Image from "next/image";
import Link from "next/link";
import { venueTiket } from "@prisma/client";
import { getDataVenueTiketByIdVenue } from "@/components/dashboard/ticket/venue/data";
import { DeleteButtonVenueTiket } from "@/components/dashboard/ticket/venue/button";

export const dynamic = "force-dynamic";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const venueTiket = await getDataVenueTiketByIdVenue(params.id);

  return (
    <div className="">
      <div className="mt-10">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold">VENUE FOR TICKET</div>
          <Link
            href={`/dashboard/ticket/venue/create/${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="my-4">
          {venueTiket.map((item: venueTiket, no: any) => (
            <div
              className="flex justify-around border-b mx-4 text-sm items-center p-1"
              key={item.id}
            >
              <div className="">{no + 1}</div>
              <Image
                src={item.gambar}
                alt=""
                width={100}
                height={100}
                className="w-[50px]"
              />
              <div className="">{item.title}</div>
              <div className="flex items-center justify-between">
                <Link
                  href={`/dashboard/ticket/venue/edit/${item.id}`}
                  className="text-sm bg-gray-50 rounded-bl-md w-full hover:bg-gray-100 text-center mx-1"
                >
                  Edit
                </Link>
                <DeleteButtonVenueTiket id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
