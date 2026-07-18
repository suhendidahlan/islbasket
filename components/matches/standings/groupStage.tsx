import React from "react";
import type { groupStage } from "@prisma/client";
import { getDataGroupStageByIdNomorTanding } from "@/components/dashboard/competition/groupStage/data";
import GroupStageTeam from "./groupStageTeam";
import { getDataKlasemenByIdGroupStage } from "@/components/dashboard/klasemen/data";

const GroupStage = async ({ id }: { id: string }) => {
  const group = await getDataGroupStageByIdNomorTanding(id);
  return (
    <div className="mb-4 mt-2 laptop:grid laptop:grid-cols-2 laptop:gap-5">
      {group.map(async (item: groupStage, no: any) => {
        const teamList = await getDataKlasemenByIdGroupStage(item.id);
        return (
          <div className="" key={item.id}>
            <div className="text-sm laptop:text-[16px] font-bold mx-4">
              {item.title}
            </div>
            <div className="my-2">
              <GroupStageTeam teamList={teamList} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default GroupStage;
