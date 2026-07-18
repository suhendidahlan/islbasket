import React from "react";
import Image from "next/image";
import Link from "next/link";
import { knockOut } from "@prisma/client";
import { getDataKnockOutByIdNomorTanding } from "@/components/dashboard/competition/knockOut/data";
import KnockOutTeams from "./knockOutTeams";

const KnockOut = async ({ id }: { id: string }) => {
  const knock = await getDataKnockOutByIdNomorTanding(id);
  return (
    <div className="mb-4 items-center container flex overflow-x-scroll min-w-full">
      {knock.map((item: knockOut, no: any) => (
        <div className="min-w-[250px]" key={item.id}>
          <div className="text-sm mx-4 bg-stone-100 p-1">{item.title}</div>
          <div className="my-2">
            <KnockOutTeams id={item.id} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default KnockOut;
