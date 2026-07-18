import React from "react";
import Image from "next/image";
import Link from "next/link";
import { klasemen } from "@prisma/client";
import { getDataKlasemenByIdGroupStage } from "@/components/dashboard/klasemen/data";
import { getDataGroupStageById } from "@/components/dashboard/competition/groupStage/data";
import { DeleteButtonKlasemen } from "@/components/dashboard/klasemen/button";
import EditForm from "@/components/dashboard/klasemen/editForm";
import { redirect } from "next/navigation";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const klasemen = await getDataKlasemenByIdGroupStage(params.id);
  const group = await getDataGroupStageById(params.id);
  if (!group) redirect("/dashboard");

  return (
    <div className="">
      <div className="mt-2 mb-8">
        <div className="m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            {group.title}
          </div>
        </div>
        <div className="my-4">
          <div className="flex justify-around mx-4 text-xs laptop:text-[16px] items-center py-2 bg-stone-100">
            <div className="flex justify-around items-center w-[40%]">
              <div className="">Rank</div>
              <div className="">Team</div>
            </div>
            <div className="flex justify-around items-center w-[50%]">
              <div className="">M</div>
              <div className="">GF</div>
              <div className="">GA</div>
              <div className="">GD</div>
              <div className="font-bold">Pts</div>
              <div className="">C</div>
            </div>
            <div className="flex items-center justify-center w-[10%]">
              <div className="">Act</div>
            </div>
          </div>
          {klasemen.map((item: klasemen, no: any) => (
            <div
              className="flex justify-around border-b mx-4 text-xs laptop:text-[14px] items-center p-1"
              key={item.id}
            >
              <div className="flex justify-around items-center w-[40%]">
                <div className="">{no + 1}</div>
                <Image
                  src={item.logo}
                  alt=""
                  width={50}
                  height={50}
                  className="w-[20px] laptop:w-[30px]"
                />
                <Link href={`/`}>{item.namaSekolah}</Link>
              </div>
              <div className="flex justify-around items-center w-[50%]">
                <div className="">{item.main}</div>
                <div className="">{item.golMasuk}</div>
                <div className="">{item.golBobol}</div>
                <div className="">{item.golMasuk - item.golBobol}</div>
                <div className="font-bold">{item.poin}</div>
                <div className="">{item.akumulasiKartu}</div>
              </div>
              <div className="flex items-center justify-end w-[10%]">
                <DeleteButtonKlasemen id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="my-4">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            Update Standings
          </div>
          <Link
            href={`/dashboard/competition/groupStage/klasemen/create/${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="my-4">
          <div className="flex justify-around mx-4 text-xs laptop:text-[16px] items-center py-2 bg-stone-100">
            <div className="flex justify-around items-center w-[40%]">
              <div className="">Rank</div>
              <div className="">Team</div>
            </div>
            <div className="flex justify-around items-center w-[50%]">
              <div className="">M</div>
              <div className="">GF</div>
              <div className="">GA</div>
              <div className="font-bold">Pts</div>
              <div className="">C</div>
            </div>
            <div className="flex items-center justify-center w-[10%]">
              <div className="">Act</div>
            </div>
          </div>
          {klasemen.map((item: klasemen, no: any) => (
            <div
              className="flex justify-around mx-4 text-xs laptop:text-[14px] items-center p-1"
              key={item.id}
            >
              <div className="flex justify-around items-center w-[40%]">
                <div className="">{no + 1}</div>
                <Image
                  src={item.logo}
                  alt=""
                  width={50}
                  height={50}
                  className="w-[20px] laptop:w-[30px]"
                />
                <Link href={`/`}>{item.namaSekolah}</Link>
              </div>
              <div className="w-[60%]">
                <EditForm data={item} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
