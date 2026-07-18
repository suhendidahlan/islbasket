import React from "react";
import Image from "next/image";
import Link from "next/link";
import { gugurTeam } from "@prisma/client";
import { getDataGugurTeamByIdKnockOut } from "@/components/dashboard/competition/knockOut/teams/data";

const KnockOutTeams = async ({ id }: { id: string }) => {
  const knock = await getDataGugurTeamByIdKnockOut(id);
  return (
    <div className="mb-4">
      {knock.map((item: gugurTeam, no: any) => (
        <div className="my-2" key={item.id}>
          <div className="flex items-center w-full">
            {item.namaSekolah !== "-" ? (
              <div className="w-[80%] flex items-center border">
                <div className="w-[30%] p-2 text-white text-xs font-bold bg-slate-700">
                  {item.title}
                </div>
                <div className="w-[70%] p-2 text-sm">{item.namaSekolah}</div>
              </div>
            ) : (
              <div className="w-[80%] flex items-center border">
                <div className="p-2 text-sm">{item.title}</div>
              </div>
            )}
            <div className="w-[20%]">--</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KnockOutTeams;
