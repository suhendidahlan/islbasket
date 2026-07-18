"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/pageComponent/navbar/page";
import { useRouter, useSearchParams } from "next/navigation";
import {
  babak,
  gugurTeam,
  kategoriRegional,
  knockOut,
  kompetisi,
  nomorTanding,
} from "@prisma/client";
import bgImage1 from "@/public/bgimage1.jpg";
import { FiArrowRight } from "react-icons/fi";
import { TfiArrowLeft, TfiClose } from "react-icons/tfi";
import { CgOptions } from "react-icons/cg";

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
  const [allKnock, setAllKnock] = useState<knockOut[]>([]);
  const [noTan, setNoTan] = useState<nomorTanding[]>([]);
  const [babak, setBabak] = useState<babak[]>([]);
  const [allTeams, setAllTeams] = useState<gugurTeam[]>([]);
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
          setAllKnock(data.allKnock);
          setNoTan(data.noTan);
          setBabak(data.babak);
          setAllTeams(data.allTeams);
        });
    };
    fetching(`/api/competition/bagan?search=${search}`);
  }, [search]);

  // matches
  const [hover, setHover] = useState(false);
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
      <div className="h-20 laptop:h-24"></div>
      <div className="my-5">
        <div className="">
          <div
            className="mt-3 h-[130px] laptop:h-[230px] bg-center bg-cover"
            style={{ backgroundImage: `url(${bgImage1.src})` }}
          >
            <div className="bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% h-full place-content-end">
              <div className="font-bold text-white px-4 text-xl py-12 laptop:text-[42px] laptop:pl-20">
                BAGAN
              </div>
            </div>
          </div>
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
                    className="flex w-[80%] justify-between border border-slate-300 rounded-md px-3 py-1"
                  >
                    <div className="tracking-wider font-bold">Filter</div>
                    <CgOptions className="" size={20} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="">
            <div className="pt-2 mx-4">
              <div className="my-2">
                {noTan.map((data: nomorTanding, no: any) => {
                  const round = babak.filter(
                    (rd) => rd.idNomorTanding === data.id,
                  );
                  return (
                    <div className="" key={data.id}>
                      <div className="text-md flex p-2 items-center justify-between">
                        <p className={`${data.warna} ${data.textColor} px-10`}>
                          {data.title}
                        </p>
                      </div>
                      <div className="">
                        {round.map((bk) => {
                          const knock = allKnock.filter(
                            (dt) => dt.idBabak === bk.id,
                          );
                          return (
                            <div className="" key={bk.id}>
                              <div className="text-center text-sm font-bold bg-stone-100 p-1 m-2">
                                {bk.title}
                              </div>
                              <div className="mb-4 items-center container flex overflow-x-scroll min-w-full">
                                {knock.map((kn: knockOut, no: any) => {
                                  const teamGugur = allTeams.filter(
                                    (ds) => ds.idKnockOut === kn.id,
                                  );
                                  return (
                                    <div className="min-w-[250px]" key={kn.id}>
                                      <div className="text-sm mx-4 bg-stone-100 p-1">
                                        {kn.title}
                                      </div>
                                      <div className="my-2">
                                        <div className="mb-4">
                                          {teamGugur.map(
                                            (item: gugurTeam, no: any) => {
                                              return (
                                                <div
                                                  className="my-2"
                                                  key={item.id}
                                                >
                                                  <div className="flex items-center w-full">
                                                    {item.namaSekolah !==
                                                    "-" ? (
                                                      <div className="w-[80%] flex items-center border">
                                                        <div className="w-[30%] p-2 text-white text-xs font-bold bg-slate-700">
                                                          {item.title}
                                                        </div>
                                                        <div className="w-[70%] p-2 text-sm">
                                                          {item.namaSekolah}
                                                        </div>
                                                      </div>
                                                    ) : (
                                                      <div className="w-[80%] flex items-center border">
                                                        <div className="p-2 text-sm">
                                                          {item.title}
                                                        </div>
                                                      </div>
                                                    )}
                                                    <div className="w-[20%]">
                                                      --
                                                    </div>
                                                  </div>
                                                </div>
                                              );
                                            },
                                          )}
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
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${
          klik ? `` : `-translate-x-full`
        } bg-stone-500/70 h-screen w-full duration-200 absolute top-0 ease-out z-40 text-[18px]`}
      >
        <div className="bg-white w-[80%] mt-20 px-8 py-4 h-screen">
          <div className="flex justify-between items-center py-4 border-b">
            <div className="text-[15px] italic font-bold">Filter & Sort</div>
            <div
              className="active:bg-blue-200"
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
                  className={`flex justify-between items-center my-4 ${item.id === idKom ? `bg-stone-100 font-bold text-2xl` : ``}`}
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
        } bg-stone-500/70 h-screen w-full duration-200 absolute top-0 ease-out z-40 text-[18px]`}
      >
        <div className="bg-white w-[80%] mt-20 px-8 py-4 h-screen">
          <div className="flex justify-between items-center py-4 border-b">
            <div className="text-[15px] italic">{myKom?.title}</div>
            <div
              className="active:bg-blue-200"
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
                    <Link href={`/matches/bagan?search=${item.id}`}>
                      {item.title}
                    </Link>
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
