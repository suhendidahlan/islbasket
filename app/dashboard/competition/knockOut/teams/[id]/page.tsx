import React from "react";
import Image from "next/image";
import Link from "next/link";
import { gugurTeam, knockOut } from "@prisma/client";
import { getDataGugurTeamByIdKnockOut } from "@/components/dashboard/competition/knockOut/teams/data";
import { getDataKnockOutById } from "@/components/dashboard/competition/knockOut/data";
import CreateForm from "@/components/dashboard/competition/knockOut/teams/createFormMany";
import { DeleteButtonGugurTeam } from "@/components/dashboard/competition/knockOut/teams/button";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const teams = await getDataGugurTeamByIdKnockOut(params.id);
  const knock: any = await getDataKnockOutById(params.id);

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold">
            GUGUR TEAM ({knock?.title})
          </div>
        </div>
        <div className="">
          <CreateForm data={knock} />
        </div>
        <div className="my-4">
          {teams.map((item: gugurTeam, no: any) => (
            <div
              className="flex justify-around border-b mx-4 text-sm items-center p-1"
              key={item.id}
            >
              <div className="w-[10%] font-bold">{no + 1}</div>
              <div className="w-[20%]">
                <Link href={`/teams/${item.id}`}>
                  <Image
                    src={item.logo}
                    alt=""
                    width={100}
                    height={100}
                    className="rounded-t-md w-[40px] h-full"
                  />
                </Link>
              </div>
              <div className="w-[60%]">
                <Link
                  href={`/teams/${item.id}`}
                  className="mx-4 py-0.5 font-bold"
                >
                  {item.namaSekolah}
                </Link>
                <p className="italic text-xs py-0.5">
                  {item.tanggal} | {item.pukul} | {item.head}
                </p>
                <p className="italic text-xs py-0.5">{item.title}</p>
              </div>
              <div className="flex items-center justify-between">
                <Link
                  href={`/dashboard/competition/knockOut/teams/edit/${item.id}`}
                  className="text-sm bg-gray-50 rounded-bl-md w-full hover:bg-gray-100 text-center mx-1"
                >
                  Edit
                </Link>
                <DeleteButtonGugurTeam id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
