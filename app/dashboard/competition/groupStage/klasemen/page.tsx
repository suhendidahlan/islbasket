"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { groupStage, klasemen } from "@prisma/client";
import { getDataKlasemenByIdGroupStage } from "@/components/dashboard/klasemen/data";
import { getDataGroupStageById } from "@/components/dashboard/competition/groupStage/data";
import { DeleteButtonKlasemen } from "@/components/dashboard/klasemen/button";
import EditForm from "@/components/dashboard/klasemen/editForm";
import { redirect, useSearchParams } from "next/navigation";

interface Props {
  id: string;
  idNomorTanding: string;
  idGroup: string;
  idTeam: string;
  logo: string;
  tim: string;
  main: number;
  poin: number;
  gol: number;
  bobol: number;
  selisih: number;
  yellow: number;
  red: number;
  jmlKartu: number;
}

const CompetitionPage = () => {
  const params = useSearchParams();
  const idGroup = params.get("idGroup");
  const [group, setGroup] = useState<groupStage>();
  const [teams, setTeams] = useState<Props[]>([]);
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setGroup(data.group);
          setTeams(data.allTeams);
        });
    };
    fetching(`/api/dashboard/klasemen?idGroup=${idGroup}`);
  }, []);
  const [result, setResult] = useState<Props[]>([]);
  useEffect(() => {
    if (teams.length > 0) {
      const teamList = teams.sort(
        (a, b) =>
          b.poin - a.poin ||
          b.selisih - a.selisih ||
          b.gol - a.gol ||
          a.jmlKartu - b.jmlKartu,
      );
      setResult(teamList);
    }
  }, [teams]);

  return (
    <div className="">
      <div className="mt-2 mb-8">
        <div className="m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            {group?.title}
          </div>
        </div>
        <Link
          href={`/dashboard/competition/groupStage/klasemen/create/${idGroup}`}
          className="px-2 bg-green-300 rounded-md"
        >
          Create
        </Link>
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
          {result.map((item: Props, no: any) => (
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
                <Link href={`/`}>{item.tim}</Link>
              </div>
              <div className="flex justify-around items-center w-[50%]">
                <div className="">{item.main}</div>
                <div className="">{item.gol}</div>
                <div className="">{item.bobol}</div>
                <div className="">{item.gol - item.bobol}</div>
                <div className="font-bold">{item.poin}</div>
                <div className="">{item.jmlKartu}</div>
              </div>
              <div className="flex items-center justify-end w-[10%]">
                <DeleteButtonKlasemen id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
