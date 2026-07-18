"use client";
import React, { useEffect, useState } from "react";
import {
  fouls,
  pemain,
  pertandingan,
  redCard,
  scorer,
  yellowCard,
} from "@prisma/client";
import { IoMdArrowDropright, IoMdClose } from "react-icons/io";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/pageComponent/navbar/page";
import { IoMdArrowDropleft } from "react-icons/io";
import {
  ImagePemain,
  ImagePemainLineUp,
} from "@/components/registration/pemain/imagePemain";
import {
  ImageEvent,
  ImageEventUnOp,
} from "@/components/pageComponent/image/event";

interface Props {
  idPemain: string;
}
[];

const ListTeamPage = () => {
  const params = useSearchParams();
  const idMatch = params.get("idMatch");
  const [session, setSession] = useState<any>();
  const [match, setMatch] = useState<pertandingan>();
  const [jabatanA, setJabatanA] = useState<pemain[]>([]);
  const [jabatanB, setJabatanB] = useState<pemain[]>([]);
  const [lineUpA, setLineUpA] = useState<pemain[]>([]);
  const [lineUpB, setLineUpB] = useState<pemain[]>([]);
  const [yellowTimA, setYellowTimA] = useState<yellowCard[]>([]);
  const [yellowTimB, setYellowTimB] = useState<yellowCard[]>([]);
  const [redTimA, setRedTimA] = useState<redCard[]>([]);
  const [redTimB, setRedTimB] = useState<redCard[]>([]);
  const [scorerA, setScorerA] = useState<scorer[]>([]);
  const [scorerB, setScorerB] = useState<scorer[]>([]);
  const [foulA, setFoulA] = useState<fouls[]>([]);
  const [foulB, setFoulB] = useState<fouls[]>([]);

  const [loading, setLoading] = useState(false);

  const user = session?.user;
  const role = user ? user.role : "user";

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setMatch(data.match);
        setJabatanA(data.jabatanA);
        setJabatanB(data.jabatanB);
        setLineUpA(data.lineUpA);
        setLineUpB(data.lineUpB);
        setYellowTimA(data.yellowTimA);
        setYellowTimB(data.yellowTimB);
        setRedTimA(data.redTimA);
        setRedTimB(data.redTimB);
        setScorerA(data.scorerA);
        setScorerB(data.scorerB);
        setFoulA(data.foulA);
        setFoulB(data.foulB);
      });
  };
  useEffect(() => {
    fetching(`/api/dashboard/pertandingan/checkPemain?id=${idMatch}`);
  }, []);

  //
  const [playerChecked, setPlayerChecked] = useState<Props[]>([]);
  const [checking, setChecking] = useState("");
  useEffect(() => {
    if (checking !== "") {
      const idP = playerChecked.filter((dt) => dt.idPemain === checking);
      if (idP.length > 0) {
        const idNew = playerChecked.filter((dt) => dt.idPemain !== checking);
        setPlayerChecked(idNew);
        setChecking("");
      } else {
        const ply = {
          idPemain: checking,
        };
        setPlayerChecked([...playerChecked, ply]);
        setChecking("");
      }
    }
  }, [checking]);

  //
  const [qrMyId, setQrMyId] = useState(false);
  const [myPemain, setMyPemain] = useState<pemain>();

  //
  const [idTeam, setIdTeam] = useState("");
  useEffect(() => {
    if (match) {
      setIdTeam(match?.idTeamA);
    }
  }, [match]);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="bg-stone-100 mt-8 p-2 flex justify-between items-center">
        <div className="flex mx-4 text-[20px] laptop:text-[26px]">
          <p className="mr-1">Checking</p>
          <p className="font-bold">Players</p>
        </div>
        <Link
          href={`/matches/setUpResult/checkPemain?search=${match?.idRegional}`}
          className="bg-slate-700 text-white text-sm px-4 rounded-xl"
        >
          log out
        </Link>
      </div>
      <div className="min-h-[2000px]">
        <div className="">
          <div
            className={`${idTeam === match?.idTeamA ? `flex justify-between items-center` : `hidden`}`}
          >
            <div className="w-[70%] font-bold p-1 text-center flex justify-between items-center">
              <div className="w-[20%] p-1">
                <Image
                  src={match?.logoA || "/kosong.png"}
                  alt=""
                  width={100}
                  height={100}
                  className="rounded-md"
                  unoptimized
                />
              </div>
              <div
                className="w-[80%] text-[18px]"
                onClick={() => setIdTeam(match?.idTeamA || "")}
              >
                {match?.timA}
              </div>
            </div>
            <div
              className="flex items-center w-[30%] p-1 text-center items-center bg-stone-100"
              onClick={() => setIdTeam(match?.idTeamB || "")}
            >
              <div className="">
                <IoMdArrowDropleft size={20} className="opacity-50" />
              </div>
              <div className="text-[12px]">{match?.timB}</div>
            </div>
          </div>
          <div
            className={`${idTeam === match?.idTeamB ? `flex justify-between items-center` : `hidden`}`}
          >
            <div className="w-[30%] p-1 text-center flex items-center bg-stone-100">
              <div
                className="text-[12px]"
                onClick={() => setIdTeam(match?.idTeamA || "")}
              >
                {match?.timA}
              </div>
              <div className="">
                <IoMdArrowDropright size={20} className="opacity-50" />
              </div>
            </div>
            <div className="w-[70%] font-bold p-1 text-center flex justify-between items-center">
              <div
                className="w-[80%] text-[18px]"
                onClick={() => setIdTeam(match?.idTeamB || "")}
              >
                {match?.timB}
              </div>
              <div className="w-[20%] p-1">
                <Image
                  src={match?.logoB || "/kosong.png"}
                  alt=""
                  width={100}
                  height={100}
                  className="rounded-md"
                  unoptimized
                />
              </div>
            </div>
          </div>
          <div
            className={`bg-white rounded-xl my-2 p-2 duration-200 ease-out absolute min-w-full ${
              idTeam === match?.idTeamA ? `` : `-translate-x-full`
            }`}
          >
            {jabatanA.map((jab) => {
              const listTimA = lineUpA.filter(
                (dt) => dt.jabatan === jab.jabatan,
              );
              return (
                <div className="" key={jab.id}>
                  <div className="text-center border-b p-3 text-md font-bold">
                    {jab.jabatan.toUpperCase()}
                  </div>
                  <div className="">
                    {listTimA?.map((item: pemain) => {
                      const scores = scorerA.filter(
                        (sc) => sc.idPemain === item.id,
                      );
                      const fouls = foulA.filter(
                        (fl) => fl.idPemain === item.id,
                      );
                      const yellow = yellowTimA.filter(
                        (y) => y.idPemain === item.id,
                      );
                      const red = redTimA.filter((r) => r.idPemain === item.id);
                      const idPly = playerChecked.filter(
                        (dt) => dt.idPemain === item.id,
                      );
                      return (
                        <div
                          className={`flex items-center m-1 p-1 ${idPly.length > 0 ? `bg-blue-200` : ``}`}
                          key={item.id}
                        >
                          <div className="flex w-[70%] items-center w-full">
                            <div
                              className="w-[30%]"
                              onClick={() => {
                                setQrMyId(true);
                                setMyPemain(item);
                              }}
                            >
                              <ImageEventUnOp
                                src={item.keyFoto}
                                alt=""
                                width={100}
                                height={100}
                                myClass="rounded-md"
                              />
                            </div>
                            <div
                              className="w-[70%] ml-2"
                              onClick={() => setChecking(item.id)}
                            >
                              <div className="">
                                <div className="flex items-center">
                                  <div className="text-[25px] font-bold bg-stone-100 rounded-md p-3 w-[20%]">
                                    {item.noPunggung}
                                  </div>
                                  <div className="text-[16px] p-1 text-center w-[80%] leading-[14px]">
                                    {item.nama}
                                  </div>
                                </div>
                                <div className="flex justify-between my-1">
                                  <div className="text-[13px] p-1 italic">
                                    {item.jabatan === "pemain"
                                      ? item.posMain
                                      : item.posisi}
                                  </div>
                                  <div className="text-[13px] p-1 italic">
                                    {item.noTanding}
                                  </div>
                                </div>
                                <div className="text-[12px] flex text-center">
                                  <div
                                    className={`w-1/4 ${scores.length > 0 ? `bg-white` : `hidden`}`}
                                  >
                                    Gol : {scores.length}
                                  </div>
                                  <div
                                    className={`w-1/4 ${fouls.length > 0 ? `bg-stone-100` : `hidden`}`}
                                  >
                                    F : {fouls.length}
                                  </div>
                                  <div
                                    className={`w-1/4 ${yellow.length > 0 ? `bg-yellow-500 text-white` : `hidden`}`}
                                  >
                                    {yellow.length}
                                  </div>
                                  <div
                                    className={`w-1/4 ${red.length > 0 ? `bg-red-500 text-white` : `hidden`}`}
                                  >
                                    {red.length}
                                  </div>
                                </div>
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
          <div
            className={`bg-white rounded-xl my-2 p-2 duration-200 ease-out absolute min-w-full ${
              idTeam === match?.idTeamB ? `` : `-translate-x-full`
            }`}
          >
            {jabatanB.map((jab) => {
              const listTimB = lineUpB.filter(
                (dt) => dt.jabatan === jab.jabatan,
              );
              return (
                <div className="" key={jab.id}>
                  <div className="text-center border-b p-3 text-md font-bold">
                    {jab.jabatan.toUpperCase()}
                  </div>
                  <div className="">
                    {listTimB?.map((item: pemain) => {
                      const scores = scorerB.filter(
                        (sc) => sc.idPemain === item.id,
                      );
                      const fouls = foulB.filter(
                        (fl) => fl.idPemain === item.id,
                      );
                      const yellow = yellowTimB.filter(
                        (y) => y.idPemain === item.id,
                      );
                      const red = redTimB.filter((r) => r.idPemain === item.id);
                      const idPly = playerChecked.filter(
                        (dt) => dt.idPemain === item.id,
                      );
                      return (
                        <div
                          className={`flex items-center m-1 p-1 ${idPly.length > 0 ? `bg-blue-200` : ``}`}
                          key={item.id}
                        >
                          <div className="flex w-[70%] items-center w-full">
                            <div
                              className="w-[30%]"
                              onClick={() => {
                                setQrMyId(true);
                                setMyPemain(item);
                              }}
                            >
                              <ImageEventUnOp
                                src={item.keyFoto}
                                alt=""
                                width={100}
                                height={100}
                                myClass="rounded-md"
                              />
                            </div>
                            <div
                              className="w-[70%] ml-2"
                              onClick={() => setChecking(item.id)}
                            >
                              <div className="">
                                <div className="flex items-center">
                                  <div className="text-[25px] font-bold bg-stone-100 rounded-md p-3 w-[20%]">
                                    {item.noPunggung}
                                  </div>
                                  <div className="text-[16px] p-1 text-center w-[80%] leading-[14px]">
                                    {item.nama}
                                  </div>
                                </div>
                                <div className="flex justify-between my-1">
                                  <div className="text-[13px] p-1 italic">
                                    {item.jabatan === "pemain"
                                      ? item.posMain
                                      : item.posisi}
                                  </div>
                                  <div className="text-[13px] p-1 italic">
                                    {item.noTanding}
                                  </div>
                                </div>
                                <div className="text-[12px] flex text-center">
                                  <div
                                    className={`w-1/4 ${scores.length > 0 ? `bg-white` : `hidden`}`}
                                  >
                                    Gol : {scores.length}
                                  </div>
                                  <div
                                    className={`w-1/4 ${fouls.length > 0 ? `bg-stone-100` : `hidden`}`}
                                  >
                                    F : {fouls.length}
                                  </div>
                                  <div
                                    className={`w-1/4 ${yellow.length > 0 ? `bg-yellow-500 text-white` : `hidden`}`}
                                  >
                                    {yellow.length}
                                  </div>
                                  <div
                                    className={`w-1/4 ${red.length > 0 ? `bg-red-500 text-white` : `hidden`}`}
                                  >
                                    {red.length}
                                  </div>
                                </div>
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
      <div
        className={`${
          qrMyId ? `top-0 ease-out` : `-top-[100%] hidden ease-out`
        } w-full bg-stone-500/80 fixed laptop:w-[100%] h-screen overflow-y-scroll z-50 duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setQrMyId(!qrMyId);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="mt-4">
            <p className="font-bold text-xl text-center bg-stone-100 rounded-md p-2">
              {myPemain?.nama}
            </p>
            <div className="flex justify-center my-10">
              <ImageEventUnOp
                src={myPemain?.keyFoto || "/user.jpg"}
                alt=""
                width={100}
                height={100}
                myClass="rounded-md w-[300px]"
              />
            </div>
            <div className="text-center text-sm italic">
              <p>ID for player registration along the event.</p>
            </div>
            <div className="text-center my-10">
              <button
                className="bg-slate-700 py-2 px-10 rounded-md text-white shadow-md"
                onClick={() => setQrMyId(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListTeamPage;
