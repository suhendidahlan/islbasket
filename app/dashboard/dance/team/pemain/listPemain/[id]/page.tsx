import React from "react";
import Image from "next/image";
import Link from "next/link";
import { pemainDance } from "@prisma/client";
import CreateFormManySup from "@/components/dashboard/dance/team/createFormMany";
import { DeleteButtonPemainDance } from "@/components/dashboard/dance/team/button";
import {
  getDataPemainDanceByIdTeam,
  getDataTeamDanceById,
} from "@/components/dashboard/dance/team/data";
import { ImageEvent } from "@/components/pageComponent/image/event";

const ListPemainsPage = async ({ params }: { params: { id: string } }) => {
  const team: any = await getDataTeamDanceById(params.id);
  const pemain = await getDataPemainDanceByIdTeam(params.id);

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold">SQUAD LIST</div>
        </div>
        <div className="pb-2 mx-2">
          <CreateFormManySup team={team} />
        </div>
        <div className="m-2">
          <div className="text-center font-bold bg-stone-100 p-2 mb-1">
            LIST PEMAIN
          </div>
          {pemain.map((item: pemainDance, no: any) => (
            <div
              className="flex justify-around border-b mx-4 text-sm items-center p-1"
              key={item.id}
            >
              <div className="">{no + 1}</div>
              {/* <Image
                src={item.foto}
                alt=""
                width={100}
                height={100}
                className="rounded-t-md w-[50px] h-full"
              /> */}
              <ImageEvent
                src={item.keyFoto}
                alt=""
                width={100}
                height={100}
                myClass="rounded-t-md w-[50px] h-full"
              />
              <div className="">{item.nama}</div>
              <div className="flex items-center justify-between">
                <Link
                  href={`/dashboard/supporter/team/pemain/edit/${item.id}`}
                  className="text-sm bg-gray-50 rounded-bl-md w-full hover:bg-gray-100 text-center mx-1"
                >
                  Edit
                </Link>
                <DeleteButtonPemainDance id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ListPemainsPage;
