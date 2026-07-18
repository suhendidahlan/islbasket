"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { vendorDok } from "@prisma/client";
import { useSearchParams } from "next/navigation";
import { DeleteButtonVendor } from "@/components/dashboard/dokumentasi/button";
import { BiEditAlt } from "react-icons/bi";

const ListTeamPage = () => {
  const params = useSearchParams();
  const idKompetisi = params.get("idKompetisi");
  const idRegional = params.get("idRegional");
  const [teams, setTeams] = useState<vendorDok[]>([]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setTeams(data.teams);
        });
    };
    fetching(`/api/dashboard/dokumentasi/vendor?idRegional=${idRegional}`);
  }, []);

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-[18px] laptop:text-[22px] font-bold">
            VENDOR LIST
          </div>
          <Link
            href={`/dashboard/dokumentasi/create?idKompetisi=${idKompetisi}&idRegional=${idRegional}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="m-2">
          <div className="">
            <div className={`text-center font-bold p-2 mb-1`}>List Teams</div>
            <div className="flex bg-stone-100 text-[12px] items-center py-2 font-bold">
              <div className="w-[10%] px-1 mx-1">No</div>
              <div className="w-[10%]">Logo</div>
              <div className="w-[30%]">Nama</div>
              <div className="w-[30%]">Kode Akses</div>
              <div className="flex items-center justify-between w-[20%]">
                Action
              </div>
            </div>
            {teams.map((tim, no: any) => {
              return (
                <div className="" key={tim.id}>
                  <div className="flex border-b text-[12px] items-center p-1">
                    <div className={`w-[10%] px-1 mx-1`}>{no + 1}</div>
                    <div className="w-[10%]">
                      <Image
                        src={tim.logo}
                        alt=""
                        width={100}
                        height={100}
                        className="rounded-t-md w-[35px]"
                      />
                    </div>
                    <div className="w-[30%]">
                      <Link
                        href={`/dashboard/dokumentasi/vendor/pemain/${tim.id}`}
                      >
                        {tim.namaVendor}
                      </Link>
                    </div>
                    <div className="w-[30%]">{tim.kodeAkses}</div>
                    <div className="flex items-center justify-between w-[20%] laptop:w-[20%] px-2">
                      <Link
                        href={`/dashboard/dokumentasi/edit/${tim.id}`}
                        className="w-full hover:opacity-50 mx-1 p-1 flex justify-center"
                      >
                        <BiEditAlt size={20} className="text-stone-500" />
                      </Link>
                      <DeleteButtonVendor id={tim.id} />
                    </div>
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
