"use client";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import { useRouter, useSearchParams } from "next/navigation";
import {
  kategoriRegional,
  kompetisi,
  nomorTanding,
  team,
} from "@prisma/client";
import bgImage1 from "@/public/bgimage1.jpg";
import { CgOptions } from "react-icons/cg";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { TfiArrowLeft, TfiClose } from "react-icons/tfi";
import Image from "next/image";

const ListTeamPage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [allCom, setAllCom] = useState<kompetisi[]>([]);
  const [com, setCom] = useState<kompetisi>();
  const [allReg, setAllReg] = useState<kategoriRegional[]>([]);
  const [reg, setReg] = useState<kategoriRegional>();
  const [allTeams, setAllTeams] = useState<team[]>([]);
  const [noTan, setNoTan] = useState<nomorTanding[]>([]);
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setAllCom(data.allCom);
          setAllReg(data.allReg);
          setCom(data.firstCom);
          setReg(data.firstReg);
          setAllTeams(data.allTeams);
          setNoTan(data.noTan);
        });
    };
    fetching(`/api/teams?search=${search}`);
  }, [search]);

  // matches
  const [hover, setHover] = useState("");
  const router = useRouter();

  //filter
  const [klik, setKlik] = useState(false);
  const [klikReg, setKlikReg] = useState(false);

  const [idKom, setIdKom] = useState("");
  const [myKom, setMyKom] = useState<kompetisi>();
  const [myReg, setMyReg] = useState<kategoriRegional[]>([]);
  useEffect(() => {
    if (idKom !== "") {
      const komp = allCom.filter((dt) => dt.id === idKom)[0];
      const regs = allReg.filter((dt) => dt.idKompetisi === idKom);
      setMyKom(komp);
      setMyReg(regs);
    }
  }, [idKom]);
  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="my-5">
        <div
          className="mt-3 h-[130px] laptop:h-[230px] bg-center bg-cover"
          style={{ backgroundImage: `url(${bgImage1.src})` }}
        >
          <div className="bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% h-full place-content-end">
            <div className="font-bold text-white px-4 text-xl py-12 laptop:text-[42px] laptop:pl-20">
              TEAMS / SQUAD
            </div>
          </div>
        </div>
        <div className="">
          <div className="laptop:flex laptop:justify-center">
            <div className="laptop:w-[80%] laptop:p-4">
              <div className="laptop:w-1/2 flex justify-between items-center text-xs laptop:text-[15px] laptop:mx-10 mx-8 mb-4 py-2">
                <div className="">
                  <p className="text-slate-500 mb-1">Competition :</p>
                  <p className="font-bold">{com?.title}</p>
                </div>
                <div className="">
                  <p className="text-slate-500 mb-1">Regional / Series :</p>
                  <p className="font-bold">{reg?.title}</p>
                </div>
              </div>
              <div className="">
                <div className="flex px-4 py-2 justify-around items-center mt-4 cursor-pointer">
                  <div
                    onClick={() => setKlik(!klik)}
                    className="flex w-[80%] justify-between border border-slate-300 rounded-md px-3 py-1 active:bg-blue-200"
                  >
                    <div className="tracking-wider font-bold">Filter</div>
                    <CgOptions className="" size={20} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="laptop:flex laptop:justify-center">
            <div className="laptop:w-[80%]">
              <div className="pt-2 mx-4">
                <div className="my-2">
                  {noTan.map((data: nomorTanding, no: any) => {
                    const teams = allTeams.filter(
                      (dt) => dt.idNomorTanding === data.id,
                    );
                    return (
                      <div className="" key={data.id}>
                        <div className="text-[16px] flex p-2 items-center justify-between border-b mb-2">
                          <p
                            className={`${data.warna} ${data.textColor} px-10`}
                          >
                            {data.title}
                          </p>
                        </div>
                        <div className="">
                          <div className="mb-4 laptop:grid laptop:grid-cols-4">
                            {teams.map((item: team, no: any) => (
                              <div
                                className={`flex items-center rounded-md m-2 p-2 ${hover === item.id ? `bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% text-white` : ` bg-stone-100`}`}
                                key={item.id}
                              >
                                <div className="w-[15%] flex justify-center">
                                  <Link
                                    href={`/teams/${item.id}`}
                                    onClick={() => setHover(item.id)}
                                  >
                                    <Image
                                      src={item.logo}
                                      alt=""
                                      width={100}
                                      height={100}
                                      className="rounded-t-md w-[35px] h-full active:bg-blue-200"
                                    />
                                  </Link>
                                </div>
                                <div className="w-[60%]">
                                  <div className="font-bold mx-4 text-[14px] active:bg-blue-200">
                                    <Link
                                      href={`/teams/${item.id}`}
                                      onClick={() => setHover(item.id)}
                                    >
                                      {item.namaSekolah}
                                    </Link>
                                  </div>
                                  <div className="mx-4 text-[12px]">
                                    <Link href={`/teams/${item.id}`}>
                                      {item.namaTim}
                                    </Link>
                                  </div>
                                </div>
                                <div
                                  className={`w-[25%] flex duration-300 ease-out ${hover === item.id ? `justify-end` : ``}`}
                                >
                                  <Link
                                    href={`/teams/${item.id}`}
                                    className="active:bg-blue-200"
                                    onClick={() => setHover(item.id)}
                                  >
                                    <FiArrowRight
                                      size={hover === item.id ? 25 : 15}
                                      className={`${hover === item.id ? `opacity-100` : `opacity-50`}`}
                                    />
                                  </Link>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${
          klik ? `` : `-translate-x-full`
        } bg-stone-500/70 h-screen w-full duration-200 fixed top-0 ease-out z-40 text-[18px] laptop:pt-10`}
      >
        <div className="bg-white w-[80%] mt-20 px-8 py-4 h-screen">
          <div className="flex justify-between items-center py-4 border-b">
            <div className="text-[15px] italic font-bold">Filter & Sort</div>
            <div
              className="active:bg-blue-200 cursor-pointer"
              onClick={() => {
                setKlik(false);
                setIdKom("");
              }}
            >
              <TfiClose size={25} opacity={50} />
            </div>
          </div>
          <div className="my-14">
            {allCom.map((item) => {
              return (
                <div
                  className={`flex justify-between items-center my-4 cursor-pointer ${item.id === idKom ? `bg-stone-100 font-bold text-2xl` : ``}`}
                  onClick={() => {
                    setIdKom(item.id);
                    setKlikReg(true);
                  }}
                  key={item.id}
                >
                  <div className="active:bg-blue-200">{item.title}</div>
                  <FiArrowRight className="opacity-50 active:bg-blue-200" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div
        className={`${
          klikReg ? `` : `-translate-x-full`
        } bg-stone-500/70 h-screen w-full duration-200 fixed top-0 ease-out z-40 text-[18px] laptop:pt-10`}
      >
        <div className="bg-white w-[80%] mt-20 px-8 py-4 h-screen">
          <div className="flex justify-between items-center py-4 border-b">
            <div className="text-[15px] italic">{myKom?.title}</div>
            <div
              className="active:bg-blue-200 cursor-pointer"
              onClick={() => {
                setKlikReg(false);
                setKlik(true);
              }}
            >
              <TfiArrowLeft size={25} opacity={50} />
            </div>
          </div>
          <div className="my-14">
            {myReg.map((item) => {
              return (
                <div
                  className="flex justify-between items-center my-4"
                  onClick={() => {
                    setKlik(false);
                    setKlikReg(false);
                    setIdKom("");
                  }}
                  key={item.id}
                >
                  <div className="active:bg-blue-200">
                    <Link href={`/teams?search=${item.id}`}>{item.title}</Link>
                  </div>
                  <FiArrowRight className="opacity-50 active:bg-blue-200" />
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
