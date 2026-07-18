"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { TiArrowRight } from "react-icons/ti";
import { useSearchParams } from "next/navigation";

interface Props {
  id: string;
  idKompetisi: string;
  logo: string;
  title: string;
  jenis: string;
}

const CompetitionPage = () => {
  const params = useSearchParams();
  const jenis = params.get("jenis");
  const idKompetisi = params.get("idKompetisi");
  const search = params.get("search");
  const cat = params.get("cat");
  const [regional, setRegional] = useState<Props[]>([]);
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setRegional(data.regional);
        });
    };
    fetching(
      `/api/dashboard/screening/pilihRegional?jenis=${jenis}&idKompetisi=${idKompetisi}`,
    );
  }, []);
  return (
    <div className="">
      <div className="mx-4">
        <div className="text-[18px] laptop:text-[22px] mb-2">
          <div className="font-bold">PILIH REGIONAL</div>
        </div>
        <div className="flex even:bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[20%]">Logo</div>
          <div className="w-[60%] px-2">Title</div>
          <div className="w-[10%] px-2">Go</div>
        </div>
        <div className="my-4">
          {regional.map((item: Props, no: any) => (
            <div
              className="flex border-b text-sm items-center py-3 px-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[20%]">
                <Image
                  src={item.logo}
                  alt=""
                  width={100}
                  height={100}
                  className="rounded-md w-[50px] h-full"
                />
              </div>
              <div className="w-[60%] px-2">
                <Link
                  href={
                    cat === "regis"
                      ? `/dashboard/dokumentasi/${search}?idKompetisi=${idKompetisi}&idRegional=${item.id}`
                      : `/documentation/admin?idRegional=${item.id}`
                  }
                >
                  {item.title}
                </Link>
              </div>
              <div className="w-[10%] px-2">
                <Link
                  href={
                    cat === "regis"
                      ? `/dashboard/dokumentasi/${search}?idKompetisi=${idKompetisi}&idRegional=${item.id}`
                      : `/documentation/admin?idRegional=${item.id}`
                  }
                >
                  <TiArrowRight size={20} className="text-stone-500" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
