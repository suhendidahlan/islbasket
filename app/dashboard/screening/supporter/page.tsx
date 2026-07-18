"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { nilaiSup } from "@prisma/client";
import { useSearchParams } from "next/navigation";

const ListTeamPage = () => {
  const params = useSearchParams();
  const idRegional = params.get("idRegional");
  const [verif, setVerif] = useState(false);
  const [teamVerif, setTeamVerif] = useState<nilaiSup>();
  const [teams, setTeams] = useState<nilaiSup[]>([]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setTeams(data.teams);
          setVerif(false);
        });
    };
    fetching(
      `/api/dashboard/screening/supporter/team?idRegional=${idRegional}`,
    );
  }, []);

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-[18px] laptop:text-[22px] font-bold">
            TEAM LIST
          </div>
        </div>
        <div className="m-2">
          <div className="">
            <div className={`text-center font-bold p-2 mb-1`}>List Teams</div>
            <div className="flex bg-stone-100 text-[12px] items-center py-2 font-bold">
              <div className="w-[5%] px-1 mx-1">No</div>
              <div className="w-[5%]">Logo</div>
              <div className="w-[20%]">Tim Sekolah</div>
              <div className="w-[10%]">Bayar</div>
              <div className="w-[10%]">Status Adm</div>
              <div className="w-[5%]">Pyr</div>
              <div className="w-[5%]">Ofc</div>
              <div className="w-[10%]">Surat Ijin</div>
              <div className="w-[10%]">Statement</div>
              <div className="w-[10%]">Jersey</div>
              <div className="flex items-center justify-between w-[10%]">
                Action
              </div>
            </div>
            {teams.map((tim, no: any) => {
              return (
                <div className="" key={tim.id}>
                  <div className="flex border-b text-[12px] items-center p-1">
                    <div className={`w-[5%] px-1 mx-1`}>{no + 1}</div>
                    <div className="w-[5%]">
                      <Image
                        src={tim.logo}
                        alt=""
                        width={100}
                        height={100}
                        className="rounded-t-md w-[35px]"
                      />
                    </div>
                    <div className="w-[20%]">
                      <Link
                        href={`/dashboard/screening/supporter/pemain?id=${tim.id}`}
                      >
                        {tim.sekolah}
                      </Link>
                    </div>
                    <div className="w-[5%]">12</div>
                    <div className="w-[5%]">12</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListTeamPage;
