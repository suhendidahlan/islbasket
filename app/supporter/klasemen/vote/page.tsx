"use client";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import { useRouter, useSearchParams } from "next/navigation";
import { babakSup, kompetisiSup, kVote, nilaiSup } from "@prisma/client";
import bgImage1 from "@/public/bgimage1.jpg";
import { CgOptions } from "react-icons/cg";
import { RiCalendarScheduleLine } from "react-icons/ri";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { TfiArrowLeft, TfiClose } from "react-icons/tfi";
import Image from "next/image";
import NavbarSupporter from "@/components/supporter/navbar/navSupporter";

interface Props {
  id: number;
  idTeam: string;
  logo: string;
  namaTim: string;
  jmlVote: number;
}

const ListTeamPage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [allCom, setAllCom] = useState<kompetisiSup[]>([]);
  const [com, setCom] = useState<kompetisiSup>();
  const [allReg, setAllReg] = useState<babakSup[]>([]);
  const [reg, setReg] = useState<babakSup>();
  const [kVotes, setKVotes] = useState<kVote[]>([]);
  const [allTeams, setAllTeams] = useState<Props[]>([]);
  const [resultTeams, setResultTeams] = useState<Props[]>([]);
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
          setKVotes(data.kVotes);
        });
    };
    fetching(`/api/supporter/klasemen/vote?search=${search}`);
  }, [search]);

  useEffect(() => {
    if (allTeams.length > 0) {
      const ris = allTeams.sort((a, b) => b.jmlVote - a.jmlVote);
      setResultTeams(ris);
    }
  }, [allTeams]);

  // matches
  const [hover, setHover] = useState(false);
  const router = useRouter();

  //filter
  const [klik, setKlik] = useState(false);
  const [klikReg, setKlikReg] = useState(false);

  const [idKom, setIdKom] = useState("");
  const [myKom, setMyKom] = useState<kompetisiSup>();
  const [myReg, setMyReg] = useState<babakSup[]>([]);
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
      <NavbarSupporter data={user} role={role} />
      <div className="h-20"></div>
      <div className="">
        <div
          className="mt-3 h-[130px] laptop:h-[230px] bg-center bg-cover"
          style={{ backgroundImage: `url(${bgImage1.src})` }}
        >
          <div className="bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% h-full place-content-end">
            <div className="font-bold text-white px-4 text-xl py-12 laptop:text-[42px] laptop:pl-20">
              KLASEMEN VOTE SUPPORTER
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
        <div className="laptop:flex laptop:justify-center">
          <div className="pt-2 mx-4 laptop:w-[70%]">
            <p className="font-bold m-2 p-2 bg-stone-100">PUBLIC VOTE</p>
            <div className="mb-4">
              {resultTeams.map((item: Props, no: any) => (
                <div
                  className="flex mx-2 text-xs text-slate-700 font-bold items-center p-1 w-full"
                  key={item.id}
                >
                  <div className="w-[10%]">{no + 1}.</div>
                  <div className="w-[20%]">
                    <Link href={`/supporter/klasemen/${item.idTeam}`}>
                      <Image
                        src={item.logo}
                        alt=""
                        width={100}
                        height={100}
                        className="rounded-t-md w-[25px] h-full"
                      />
                    </Link>
                  </div>
                  <div className="w-[60%]">
                    <Link
                      href={`/supporter/klasemen/${item.idTeam}`}
                      className="mx-4 border-b py-2"
                    >
                      {item.namaTim}
                    </Link>
                  </div>
                  <div className="w-[10%]">
                    <Link
                      href={`/supporter/klasemen/${item.idTeam}`}
                      className="py-2"
                    >
                      {item.jmlVote}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="laptop:flex laptop:justify-center">
          <div className="pt-2 mx-4 laptop:w-[70%]">
            <p className="font-bold m-2 p-2 bg-stone-100">KOORDINATOR VOTE</p>
            <div className="flex p-1 text-xs font-bold mx-2">
              <div className="w-[60%]">Voters</div>
              <div className="w-[40%]">Pilihan</div>
            </div>
            <div className="mb-4">
              {kVotes.map((item: kVote) => (
                <div
                  className="flex text-xs text-slate-700 items-center p-1 border-b"
                  key={item.id}
                >
                  <div className="w-[60%] font-bold text-[10px] py-2">
                    {item.id}
                  </div>
                  <div className="w-[40%]">
                    <div className="">{item.timA}</div>
                    <div className="">{item.timB}</div>
                    <div className="">{item.timC}</div>
                  </div>
                </div>
              ))}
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
                    <Link href={`/supporter/klasemen/vote?search=${item.id}`}>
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
