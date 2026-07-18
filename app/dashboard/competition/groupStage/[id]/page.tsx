import React from "react";
import Image from "next/image";
import Link from "next/link";
import { groupStage } from "@prisma/client";
import { DeleteButtonGroupStage } from "@/components/dashboard/competition/groupStage/button";
import { getDataGroupStageByIdBabak } from "@/components/dashboard/competition/groupStage/data";
import { BiEditAlt } from "react-icons/bi";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const groupStage = await getDataGroupStageByIdBabak(params.id);

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            GROUP STAGE
          </div>
          <Link
            href={`/dashboard/competition/groupStage/create/${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[60%] px-2">Title</div>
          <div className="flex items-center justify-between w-[30%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {groupStage.map((item: groupStage, no: any) => (
            <div
              className="flex border-b mx-4 text-sm items-center p-1"
              key={item.id}
            >
              <div className="w-[10%]">{no + 1}</div>
              <div className="w-[60%]">
                <Link
                  href={`/dashboard/competition/groupStage/klasemen?idGroup=${item.id}`}
                >
                  {item.title}
                </Link>
              </div>
              <div className="flex items-center justify-between w-[30%] p-1">
                <Link
                  href={`/dashboard/competition/groupStage/edit/${item.id}`}
                  className="w-full hover:bg-gray-100 flex justify-center"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonGroupStage id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
