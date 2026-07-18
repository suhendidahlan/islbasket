"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  hariKe,
  kategoriRegional,
  kompetisi,
  nomorTanding,
  pertandingan,
  youtube,
} from "@prisma/client";
import Navbar from "@/components/pageComponent/navbar/page";
import bgImage1 from "@/public/bgimage1.jpg";
import { useRouter } from "next/navigation";
import { CgOptions } from "react-icons/cg";
import { RiCalendarScheduleLine } from "react-icons/ri";
import { FiArrowRight } from "react-icons/fi";
import { TfiArrowLeft, TfiClose } from "react-icons/tfi";
import { IoMdClose } from "react-icons/io";

const CompetitionPage = () => {
  const [search, setSearch] = useState("first");
  const [day, setDay] = useState("all");
  const router = useRouter();
  const [session, setSession] = useState<any>();
  const [tutorial, setTutorial] = useState<youtube[]>([]);

  const [allCom, setAllCom] = useState<kompetisi[]>([]);
  const [com, setCom] = useState<kompetisi>();
  const [allReg, setAllReg] = useState<kategoriRegional[]>([]);
  const [reg, setReg] = useState<kategoriRegional>();
  const [noTan, setNoTan] = useState<nomorTanding[]>([]);
  const [myDays, setMyDays] = useState<hariKe[]>([]);
  const [result, setResult] = useState<hariKe[]>([]);
  const [allMatches, setAllMatches] = useState<pertandingan[]>([]);

  const [idTik, setIdTik] = useState("");

  const user = session?.user;
  const role: any = session?.user.role;

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setTutorial(data.tutorial);
          setAllCom(data.allCom);
          setAllReg(data.allReg);
          setCom(data.firstCom);
          setReg(data.firstReg);
          setNoTan(data.noTan);
          setMyDays(data.myDays);
          setResult(data.myDays);
          setAllMatches(data.allMatches);
          setIdTik("");
        });
    };
    fetching(`/api/tickets?search=${search}`);
  }, [search]);

  //filter
  const [klik, setKlik] = useState(false);
  const [klikHari, setKlikHari] = useState(false);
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

  //filter days
  useEffect(() => {
    if (day !== "all") {
      const myprt = myDays.filter((dy) => dy.id === day);
      setResult(myprt);
    } else {
      setResult(myDays);
    }
  }, [day]);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div
        className="bg-center bg-cover w-screen"
        style={{ backgroundImage: `url(${bgImage1.src})` }}
      >
        <div className="bg-gradient-to-t from-blue-700/90 from-10% via-sky-600/75 via-30% to-indigo-500/90 to-90% h-full pb-10">
          <div className="pt-8 text-center text-white mb-4">
            <p className="text-sm tracking-[5px]">OFFICIAL</p>
            <p className="font-bold tracking-[8px] text-2xl">TICKETING</p>
          </div>
          <div className="">
            <div className="laptop:w-1/2 flex justify-between items-center text-xs laptop:text-[15px] laptop:mx-10 mx-8">
              <div className="">
                <p className="text-white mb-1">Competition :</p>
                <p className="font-bold">{com?.title}</p>
              </div>
              <div className="">
                <p className="text-white mb-1">Regional / Series :</p>
                <p className="font-bold">{reg?.title}</p>
              </div>
            </div>
            <div className="flex px-4 py-2 justify-around items-center mt-4 cursor-pointer text-white">
              <div
                onClick={() => setKlik(!klik)}
                className="flex w-[80%] justify-between rounded-md px-3 py-1 bg-stone-800/90"
              >
                <div className="tracking-wider active:bg-blue-200">Filter</div>
                <CgOptions className="active:bg-blue-200" size={20} />
              </div>
              <div
                onClick={() => setKlikHari(!klikHari)}
                className="rounded-md px-3 py-2 active:bg-blue-200 bg-stone-800/90"
              >
                <RiCalendarScheduleLine className="" size={20} />
              </div>
            </div>
          </div>
          <div className="">
            {result.map((hr) => {
              const match: pertandingan[] = allMatches.filter(
                (dt) => dt.idHari === hr.id,
              );
              return (
                <div className="mb-8" key={hr.id}>
                  <div
                    className={`text-white px-4 py-1 my-2 mx-4 bg-stone-800/90 rounded-md ${match.length == 0 ? `hidden` : ``}`}
                  >
                    <div className="text-sm laptop:text-[16px]">{hr.title}</div>
                  </div>
                  <div className="laptop:grid laptop:grid-cols-3 laptop:gap-2">
                    {match.map((item: pertandingan) => {
                      const not = noTan.filter(
                        (nt) => nt.id === item.idNomorTanding,
                      )[0];
                      return (
                        <div
                          className="bg-stone-800/90 mx-4 my-2 px-2 py-4 rounded-xl"
                          key={item.id}
                        >
                          <div className="text-white flex justify-center items-center">
                            <div className="text-center">
                              <div className="flex justify-center">
                                <Link href={`/teams/${item.idTeamA}`}>
                                  <Image
                                    src={item.logoA}
                                    alt="logo"
                                    width={100}
                                    height={100}
                                    className="w-[50px]"
                                  />
                                </Link>
                              </div>
                              <div className="my-2 text-[13px] font-bold">
                                {item.timA}
                              </div>
                            </div>
                            <div className="mx-2 font-bold text-xl">VS</div>
                            <div className="text-center">
                              <div className="flex justify-center">
                                <Link href={`/teams/${item.idTeamB}`}>
                                  <Image
                                    src={item.logoB}
                                    alt="logo"
                                    width={100}
                                    height={100}
                                    className="w-[50px]"
                                  />
                                </Link>
                              </div>
                              <div className="my-2 text-[13px] font-bold">
                                {item.timB}
                              </div>
                            </div>
                          </div>
                          <div className="flex justify-center items-center">
                            <p className="text-slate-600">----------</p>
                            <p
                              className={`text-[12px] mx-4 ${not.warna} ${not.textColor} px-2 rounded-md`}
                            >
                              {item.nomorTanding}
                            </p>
                            <p className="text-slate-600">----------</p>
                          </div>
                          <div className="text-center text-white py-1">
                            <div className="flex justify-center text-[12px]">
                              <p className="mx-1">{item.tanggal}</p>
                              <p className="mx-1">|</p>
                              <p className="mx-1">{item.venue}</p>
                            </div>
                            <p className="text-xl font-bold my-1">
                              {item.pukul}
                            </p>
                          </div>
                          <div
                            onClick={() => setIdTik(item.id)}
                            className={`${idTik === item.id ? `opacity-70` : ``} mx-8 rounded-md text-white bg-gradient-to-l from-blue-700/90 from-10% via-sky-600/75 via-30% to-indigo-500/90 to-90% flex justify-center p-2`}
                          >
                            <Link
                              href={`/ticket/${item.id}`}
                              className="tracking-[4px]"
                            >
                              {idTik === item.id
                                ? `PROCESSING ...`
                                : `BELI TICKET`}
                            </Link>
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
      <div className="grid grid-cols-1 mx-6 laptop:grid-cols-2 laptop:gap-5">
        {tutorial.map((item: youtube) => (
          <div className="" key={item.id}>
            <iframe
              className="my-2 rounded-lg w-full h-[200px] tablet:h-[430px] laptop:h-[360px]"
              width="560"
              height="290"
              src={item.kode}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure"
              allowFullScreen
            ></iframe>
          </div>
        ))}
      </div>
      <div
        className={`${
          klikHari ? `top-0 opacity-100` : `-top-[100%] opacity-0`
        } bg-stone-500/80 fixed w-screen laptop:w-[80%] h-screen z-50 ease-out duration-300 delay-300`}
      >
        <div className="mt-28 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-end">
            <button
              onClick={() => {
                setKlikHari(!klikHari);
              }}
              className="active:bg-blue-200 font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="mt-4 mx-4">
            <p className="font-bold text-xl">Filter Days</p>
            <p className="text-xs mt-2">Choose Days of Matches :</p>
            <div>
              <div className="my-2">
                {myDays.map((item: hariKe) => (
                  <div
                    className="my-4 border-b w-full active:bg-blue-200"
                    key={item.id}
                    onClick={() => {
                      setKlikHari(false);
                      setSearch(search);
                      setDay(item.id);
                    }}
                  >
                    {item.title}
                  </div>
                ))}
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
                    setSearch(item.id);
                    setDay("all");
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
    </div>
  );
};

export default CompetitionPage;
