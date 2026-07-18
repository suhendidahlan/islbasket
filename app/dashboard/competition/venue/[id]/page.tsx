import React from "react";
import Image from "next/image";
import Link from "next/link";
import { nomorTanding } from "@prisma/client";
import { getDataNoTandingByIdRegional } from "@/components/dashboard/competition/nomorTanding/data";
import { DeleteButtonNomorTanding } from "@/components/dashboard/competition/nomorTanding/button";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const noTanding = await getDataNoTandingByIdRegional(params.id);

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold">NOMOR TANDING LIST</div>
          <Link
            href={`/dashboard/competition/nomorTanding/create/${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="my-4">
          {noTanding.map((item: nomorTanding, no: any) => (
            <div
              className="flex justify-around border-b mx-4 text-sm items-center p-1"
              key={item.id}
            >
              <div className="">{no + 1}</div>
              <Link href={`/dashboard/competition/babak/${item.id}`}>
                {item.title}
              </Link>
              <div className="flex items-center justify-between">
                <Link
                  href={`/dashboard/competition/nomorTanding/edit/${item.id}`}
                  className="text-sm bg-gray-50 rounded-bl-md w-full hover:bg-gray-100 text-center mx-1"
                >
                  Edit
                </Link>
                <DeleteButtonNomorTanding id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
