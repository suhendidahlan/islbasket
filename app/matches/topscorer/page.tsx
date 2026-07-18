"use client";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import { useRouter, useSearchParams } from "next/navigation";
import {
  kategoriRegional,
  kompetisi,
  nomorTanding,
  pemainVote,
  scorer,
  team,
} from "@prisma/client";
import bgImage1 from "@/public/bgimage1.jpg";
import { CgOptions } from "react-icons/cg";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { TfiArrowLeft, TfiClose } from "react-icons/tfi";
import { ImagePemain } from "@/components/registration/pemain/imagePemain";
import { ImageEvent } from "@/components/pageComponent/image/event";

const TopScorerPage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [allCom, setAllCom] = useState<kompetisi[]>([]);
  const [com, setCom] = useState<kompetisi>();
  const [allReg, setAllReg] = useState<kategoriRegional[]>([]);
  const [reg, setReg] = useState<kategoriRegional>();
  const [noTan, setNoTan] = useState<nomorTanding[]>([]);
  const [allTopScorers, setAllTopScorers] = useState<scorer[]>([]);
  const [allTeams, setAllTeams] = useState<team[]>([]);
  const [allVotes, setAllVotes] = useState<pemainVote[]>([]);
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
          setAllTopScorers(data.allTopScorers);
          setNoTan(data.noTan);
          setAllTeams(data.allTeams);
          setAllVotes(data.allVotes);
        });
    };
    fetching(`/api/competition/topScorer?search=${search}`);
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

  //
  interface Props {
    id: number;
    idNomorTanding: string;
    idTeam: string;
    idPemain: string;
    foto: string;
    nama: string;
    jmlGol: number;
  }
  const [topScor, setTopScor] = useState<Props[]>([]);
  useEffect(() => {
    if (allTopScorers.length > 0) {
      const scor = allTopScorers.filter((obj, i, arr) => {
        return arr.findIndex((dt) => dt.idPemain === obj.idPemain) === i;
      });
      const tops: Props[] = [];
      scor.map((item, idx) => {
        const jmlG = allTopScorers.filter(
          (gl) => gl.idPemain === item.idPemain,
        );
        const itm = {
          id: idx,
          idNomorTanding: item.idNomorTanding,
          idTeam: item.idTeam,
          idPemain: item.idPemain,
          foto: item.foto,
          nama: item.nama,
          jmlGol: jmlG.length,
        };
        tops.push(itm);
      });
      setTopScor(tops);
    }
  }, [allTopScorers]);

  const [topVotes, setTopVotes] = useState<Props[]>([]);
  useEffect(() => {
    if (allVotes.length > 0) {
      const scor = allVotes.filter((obj, i, arr) => {
        return arr.findIndex((dt) => dt.idPemain === obj.idPemain) === i;
      });
      const tops: Props[] = [];
      scor.map((item, idx) => {
        const jmlG = allVotes.filter((gl) => gl.idPemain === item.idPemain);
        const itm = {
          id: idx,
          idNomorTanding: item.idNomorTanding,
          idTeam: item.idTeam,
          idPemain: item.idPemain,
          foto: item.foto,
          nama: item.nama,
          jmlGol: jmlG.length,
        };
        tops.push(itm);
      });
      setTopVotes(tops);
    }
  }, [allVotes]);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="my-5">
        <div className="">
          <div
            className="mt-3 h-[130px] laptop:h-[230px] bg-center bg-cover"
            style={{ backgroundImage: `url(${bgImage1.src})` }}
          >
            <div className="bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% h-full place-content-end">
              <div className="font-bold text-white px-4 text-xl py-12 laptop:text-[42px] laptop:pl-20">
                TOP SCORER & VOTES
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
                    <div className="tracking-wider font-bold active:bg-blue-200">
                      Filter
                    </div>
                    <CgOptions className="" size={20} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="laptop:flex laptop:justify-center">
            <div className="laptop:w-[80%]">
              <div className="my-2 pt-2 mx-4">
                {noTan.map((item: nomorTanding, no: any) => {
                  const topScore: Props[] = topScor
                    .filter((dt) => dt.idNomorTanding === item.id)
                    .sort((a, b) => b.jmlGol - a.jmlGol)
                    .slice(0, 20);

                  const topVotesPemain: Props[] = topVotes
                    .filter((dt) => dt.idNomorTanding === item.id)
                    .sort((a, b) => b.jmlGol - a.jmlGol)
                    .slice(0, 20);
                  return (
                    <div className="" key={item.id}>
                      <div className="text-[16px] flex p-2 items-center justify-between border-b mb-2">
                        <p className={`${item.warna} ${item.textColor} px-10`}>
                          {item.title}
                        </p>
                      </div>
                      <div className="mb-4 laptop:grid laptop:grid-cols-2 laptop:gap-6">
                        <div
                          className={`${topScore.length == 0 ? `hidden` : `my-3`}`}
                        >
                          <div className="font-bold text-md px-4 py-1 bg-stone-100 my-2">
                            TOP SCORERS (Most Valuable Player)
                          </div>
                          {topScore.map((data: Props, no: any) => {
                            const team = allTeams.filter(
                              (tm) => tm.id === data.idTeam,
                            )[0];
                            return (
                              <div
                                className="flex mx-2 text-xs text-slate-700 items-center p-1 w-full"
                                key={data.id}
                              >
                                <div className="w-[10%]">{no + 1}.</div>
                                <div className="w-[20%]">
                                  <Link href={`/teams/pemain/${data.idPemain}`}>
                                    <ImageEvent
                                      src={data.foto || "/user.jpg"}
                                      alt=""
                                      width={100}
                                      height={100}
                                      myClass="rounded-t-md w-[70px] h-full active:bg-blue-200"
                                    />
                                  </Link>
                                </div>
                                <div className="w-[60%] ml-4">
                                  <div className="py-0.5 font-bold laptop:text-[16px] active:bg-blue-200">
                                    <Link
                                      href={`/teams/pemain/${data.idPemain}`}
                                    >
                                      {data.nama}
                                    </Link>
                                  </div>
                                  <p className="italic text-xs py-0.5">
                                    {team?.namaSekolah}
                                  </p>
                                </div>
                                <div className="w-[10%] font-bold text-xl">
                                  {data.jmlGol}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <div
                          className={`${topVotesPemain.length == 0 ? `hidden` : `my-3`}`}
                        >
                          <div className="font-bold text-md px-4 py-1 bg-stone-100 my-2">
                            TOP VOTES (Most Popular Player)
                          </div>
                          {topVotesPemain.map((data: Props, no: any) => {
                            const team = allTeams.filter(
                              (tm) => tm.id === data.idTeam,
                            )[0];
                            return (
                              <div
                                className="flex mx-2 text-xs text-slate-700 items-center p-1 w-full"
                                key={data.id}
                              >
                                <div className="w-[10%]">{no + 1}.</div>
                                <div className="w-[20%]">
                                  <Link href={`/teams/pemain/${data.idPemain}`}>
                                    <ImageEvent
                                      src={data.foto || "/user.jpg"}
                                      alt=""
                                      width={100}
                                      height={100}
                                      myClass="rounded-t-md w-[70px] h-full active:bg-blue-200"
                                    />
                                  </Link>
                                </div>
                                <div className="w-[60%] ml-4">
                                  <div className="py-0.5 font-bold laptop:text-[16px] active:bg-blue-200">
                                    <Link
                                      href={`/teams/pemain/${data.idPemain}`}
                                    >
                                      {data.nama}
                                    </Link>
                                  </div>
                                  <p className="italic text-xs py-0.5">
                                    {team?.namaSekolah}
                                  </p>
                                </div>
                                <div className="w-[10%] font-bold text-xl">
                                  {data.jmlGol}
                                </div>
                              </div>
                            );
                          })}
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
                    <Link href={`/matches/topscorer?search=${item.id}`}>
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

export default TopScorerPage;
