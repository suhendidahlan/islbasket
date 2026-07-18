"use client";
import React, { useEffect, useState } from "react";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import {
  gambar,
  hariKe,
  kategoriRegional,
  kompetisi,
  nomorTanding,
  pertandingan,
} from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import { HiArrowLongLeft, HiArrowLongRight } from "react-icons/hi2";
import Navbar from "@/components/pageComponent/navbar/page";
import { FiArrowRight } from "react-icons/fi";

const TiketScannerPelunasPage = () => {
  const params = useSearchParams();
  const idRegional = params.get("idRegional");
  const paramsRoute = useRouter();
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [akses, setAkses] = useState<boolean>(true);
  const [logo, setLogo] = useState<gambar>();
  const [com, setCom] = useState<kompetisi>();
  const [reg, setReg] = useState<kategoriRegional>();
  const [noTan, setNoTan] = useState<nomorTanding[]>([]);
  const [result, setResult] = useState<hariKe[]>([]);
  const [allMatches, setAllMatches] = useState<pertandingan[]>([]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setCom(data.firstCom);
          setReg(data.firstReg);
          setNoTan(data.noTan);
          setResult(data.myDays);
          setAllMatches(data.allMatches);
          setAkses(data.akses);
        });
    };
    fetching(`/api/dokumentasi/admin/list?idRegional=${idRegional}`);
  }, []);

  useEffect(() => {
    if (akses == false) {
      redirect(`/notFound`);
    }
  }, [akses]);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="p-3 pt-[100px]">
        <div className="w-full flex justify-start items-center">
          <div className="bg-stone-100 text-center p-2 my-2 w-1/2 active:bg-green-100 mx-1">
            <Link
              href={`/documentation/admin?idRegional=${idRegional}`}
              className="flex items-center justify-end"
            >
              <HiArrowLongLeft size={30} className="mx-1 opacity-50" />
              Back to List
            </Link>
          </div>
        </div>
        <div className="bg-stone-100 text-center p-2 my-2">
          Detail by Matches
        </div>
        <div className="laptop:flex laptop:justify-center">
          <div className="laptop:w-[80%]">
            {result.map((item: hariKe) => {
              const match: pertandingan[] = allMatches.filter(
                (dt) => dt.idHari === item.id,
              );
              return (
                <div className="mb-5" key={item.id}>
                  <div
                    className={`flex justify-between items-center px-4 py-1 my-2 ${match.length == 0 ? `hidden` : ``}`}
                  >
                    <div className="font-bold text-sm laptop:text-[16px]">
                      {item.title}
                    </div>
                    <div className="">
                      <Image
                        src={com?.logo || "/user.jpg"}
                        alt=""
                        width={50}
                        height={50}
                        className="laptop:w-[30px] w-[20px]"
                      />
                    </div>
                  </div>
                  <div className="">
                    {match.map((prt: pertandingan) => {
                      const nt = noTan.filter(
                        (dt) => dt.id === prt.idNomorTanding,
                      )[0];
                      return (
                        <div className="" key={prt.id}>
                          <div className={`mx-2 mb-3 cursor-pointer border-b`}>
                            <div className="flex items-center laptop:px-5">
                              <div
                                className={`${nt.warna} ${nt.textColor} w-[10%] text-[10px] laptop:text-[14px] rounded-md leading-[10px] p-1 m-1 text-center tracking-wider font-bold`}
                              >
                                {prt.nomorTanding}
                              </div>
                              <div className="w-[80%] flex items-center py-2 laptop:py-3">
                                <div className="flex items-center w-[42%]">
                                  <Link
                                    href={`/documentation/admin/id?search=${prt.id}`}
                                    className={`text-slate-800 active:bg-blue-200 w-[80%] text-end text-[11px] leading-[10px] px-2 text-center tracking-wide font-bold laptop:text-[15px]`}
                                  >
                                    {prt.timA}
                                  </Link>
                                  <div className="w-[20%] flex justify-center">
                                    <Image
                                      src={prt.logoA}
                                      alt=""
                                      width={100}
                                      height={100}
                                      className="w-[40px]"
                                    />
                                  </div>
                                </div>
                                <div className="w-[16%] text-center mx-2 font-bold">
                                  {prt.scoreA !== "-" || prt.scoreB !== "-" ? (
                                    <div className="text-[13px] laptop:text-[18px] leading-[11px] px-1 py-2 text-white rounded-md bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/90 to-90%">
                                      {prt.scoreA} - {prt.scoreB}
                                    </div>
                                  ) : (
                                    <div
                                      className={`text-[11px] laptop:text-[16px] laptop:font-bold leading-[11px] p-1 laptop:p-2 border border-stone-300 rounded-md`}
                                    >
                                      {prt.pukul}
                                    </div>
                                  )}
                                </div>
                                <div className="flex items-center w-[42%]">
                                  <div className="w-[20%] flex justify-center">
                                    <Image
                                      src={prt.logoB}
                                      alt=""
                                      width={100}
                                      height={100}
                                      className="w-[40px]"
                                    />
                                  </div>
                                  <Link
                                    href={`/documentation/admin/id?search=${prt.id}`}
                                    className={`active:bg-blue-200 w-[80%] text-start text-[11px] leading-[10px] px-2 text-center tracking-wide font-bold laptop:text-[15px] text-slate-800`}
                                  >
                                    {prt.timB}
                                  </Link>
                                </div>
                              </div>
                              <div className="hidden laptop:flex laptop:text-[13px]/3">
                                <div className="italic">{prt.babak}</div>
                                <div className="">at {prt.venue}</div>
                              </div>
                              <div className="w-[10%] flex justify-center">
                                <Link
                                  href={`/documentation/admin/id?search=${prt.id}`}
                                  className="active:bg-blue-200"
                                >
                                  <FiArrowRight
                                    className={`opacity-50`}
                                    size={16}
                                  />
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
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

export default TiketScannerPelunasPage;
