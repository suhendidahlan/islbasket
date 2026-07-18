"use client";
import React, { useEffect, useState } from "react";
import {
  bobol,
  fouls,
  matchRef,
  pemain,
  pertandingan,
  redCard,
  scorer,
  yellowCard,
} from "@prisma/client";
import { IoIosFootball } from "react-icons/io";
import { TbCardsFilled } from "react-icons/tb";
import Image from "next/image";
import Navbar from "@/components/pageComponent/navbar/page";
import { MdOutlineSports } from "react-icons/md";
import Link from "next/link";
import { ImageEvent } from "@/components/pageComponent/image/event";

const ResultMatchPage = ({ params }: { params: { id: string } }) => {
  const [session, setSession] = useState<any>();
  const [match, setMatch] = useState<pertandingan>();
  const [lineUpA, setLineUpA] = useState<pemain[]>([]);
  const [lineUpB, setLineUpB] = useState<pemain[]>([]);
  const [scoreA, setScoreA] = useState<scorer[]>([]);
  const [scoreB, setScoreB] = useState<scorer[]>([]);
  const [yellowA, setYellowA] = useState<yellowCard[]>([]);
  const [yellowB, setYellowB] = useState<yellowCard[]>([]);
  const [redA, setRedA] = useState<redCard[]>([]);
  const [redB, setRedB] = useState<redCard[]>([]);
  const [foulA, setFoulA] = useState<fouls[]>([]);
  const [foulB, setFoulB] = useState<fouls[]>([]);
  const [golTimA, setGolTimA] = useState<scorer[]>([]);
  const [golTimB, setGolTimB] = useState<scorer[]>([]);
  const [bobolTimA, setBobolTimA] = useState<bobol[]>([]);
  const [bobolTimB, setBobolTimB] = useState<bobol[]>([]);
  const [foulTimA, setFoulTimA] = useState<fouls[]>([]);
  const [foulTimB, setFoulTimB] = useState<fouls[]>([]);
  const [yellowTimA, setYellowTimA] = useState<yellowCard[]>([]);
  const [yellowTimB, setYellowTimB] = useState<yellowCard[]>([]);
  const [redTimA, setRedTimA] = useState<redCard[]>([]);
  const [redTimB, setRedTimB] = useState<redCard[]>([]);
  const [matchRef, setMatchRef] = useState<matchRef[]>([]);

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
        setLineUpA(data.lineUpA);
        setLineUpB(data.lineUpB);
        setScoreA(data.scoreA);
        setScoreB(data.scoreB);
        setYellowA(data.yellowA);
        setYellowB(data.yellowB);
        setRedA(data.redA);
        setRedB(data.redB);
        setFoulA(data.foulA);
        setFoulB(data.foulB);
        setGolTimA(data.golTimA);
        setGolTimB(data.golTimB);
        setBobolTimA(data.bobolTimA);
        setBobolTimB(data.bobolTimB);
        setFoulTimA(data.foulTimA);
        setFoulTimB(data.foulTimB);
        setYellowTimA(data.yellowTimA);
        setYellowTimB(data.yellowTimB);
        setRedTimA(data.redTimA);
        setRedTimB(data.redTimB);
        setMatchRef(data.matchRef);
      });
  };
  useEffect(() => {
    fetching(`/api/competition/pertandingan?id=${params.id}`);
  }, []);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="laptop:flex laptop:justify-center">
        <div className="laptop:w-[70%]">
          <div className="mt-5 flex mx-4 text-[20px] laptop:text-[26px]">
            <p className="mr-1">Matchday</p>
            <p className="font-bold">Result</p>
          </div>
          <div className="p-2">
            <div className="" key={match?.id}>
              <div className="px-2">
                <div className="flex items-center mb-2 py-1">
                  <div className="flex w-[100%] items-center bg-stone-100 p-2 rounded-md">
                    <div className="flex items-center w-[40%]">
                      <div className="w-[30%] flex justify-center">
                        <Image
                          src={match?.logoA || `/user.jpg`}
                          alt=""
                          width={100}
                          height={100}
                          className="w-[35px] laptop:w-[50px]"
                        />
                      </div>
                      <div className="w-[70%] text-end text-[13px] laptop:text-[18px] leading-[12px] px-2 text-center tracking-wide font-bold">
                        <Link href={`/teams/${match?.idTeamA}`}>
                          {match?.timA}
                        </Link>
                      </div>
                    </div>
                    <div className="w-[20%] text-center bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% rounded-md text-white font-bold mx-2">
                      {match?.scoreA !== "-" && match?.scoreB !== "-" ? (
                        <div className="text-[18px] laptop:text-[22px] leading-[11px] px-2 pt-2 pb-1">
                          {scoreA.length} - {scoreB.length}
                        </div>
                      ) : (
                        <div className="text-[17px] leading-[11px] p-1.5">
                          vs
                        </div>
                      )}
                      <p
                        className={
                          match?.scoreA !== "-" && match?.scoreB !== "-"
                            ? `text-[9px] tracking-wider`
                            : `hidden`
                        }
                      >
                        Full Time
                      </p>
                    </div>
                    <div className="flex items-center w-[40%]">
                      <div className="w-[70%] text-start text-[13px] laptop:text-[18px] leading-[12px] px-2 text-center tracking-wide font-bold">
                        <Link href={`/teams/${match?.idTeamB}`}>
                          {match?.timB}
                        </Link>
                      </div>
                      <div className="w-[30%] flex justify-center">
                        <Image
                          src={match?.logoB || "/user.jpg"}
                          alt=""
                          width={100}
                          height={100}
                          className="w-[35px] laptop:w-[50px]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex border-b my-1 py-1">
                  <div className="text-xs w-[45%] laptop:grid laptop:grid-cols-2 laptop:gap-x-10">
                    {scoreA.map((data: scorer) => (
                      <div
                        className="flex items-center justify-between ml-4"
                        key={data.id}
                      >
                        <p className="font-bold">({data.menit})</p>
                        <p>{data.nama}</p>
                      </div>
                    ))}
                  </div>
                  <div className="w-[10%] flex justify-center mx-6">
                    <IoIosFootball size={20} />
                  </div>
                  <div className="text-xs w-[45%] text-end laptop:grid laptop:grid-cols-2 laptop:gap-x-10">
                    {scoreB.map((data: scorer) => (
                      <div
                        className="flex items-center justify-between mr-4"
                        key={data.id}
                      >
                        <p>{data.nama}</p>
                        <p className="font-bold">({data.menit})</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex border-b my-1 py-1">
                  <div className="text-xs w-[45%] laptop:grid laptop:grid-cols-2 laptop:gap-x-10">
                    {yellowA.map((data: yellowCard) => (
                      <div
                        className="flex items-center justify-between ml-4"
                        key={data.id}
                      >
                        <p className="font-bold">({data.menit})</p>
                        <p>{data.nama}</p>
                      </div>
                    ))}
                  </div>
                  <div className="w-[10%] flex justify-center mx-6 text-yellow-500">
                    <TbCardsFilled size={20} />
                  </div>
                  <div className="text-xs w-[45%] text-end laptop:grid laptop:grid-cols-2 laptop:gap-x-10">
                    {yellowB.map((data: yellowCard) => (
                      <div
                        className="flex items-center justify-between mr-4"
                        key={data.id}
                      >
                        <p>{data.nama}</p>
                        <p className="font-bold">({data.menit})</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex border-b my-1 py-1">
                  <div className="text-xs w-[45%] laptop:grid laptop:grid-cols-2 laptop:gap-x-10">
                    {redA.map((data: redCard) => (
                      <div
                        className="flex items-center justify-between ml-4"
                        key={data.id}
                      >
                        <p className="font-bold">({data.menit})</p>
                        <p>{data.nama}</p>
                      </div>
                    ))}
                  </div>
                  <div className="w-[10%] flex justify-center mx-6 text-red-600">
                    <TbCardsFilled size={20} />
                  </div>
                  <div className="text-xs w-[45%] text-end laptop:grid laptop:grid-cols-2 laptop:gap-x-10">
                    {redB.map((data: redCard) => (
                      <div
                        className="flex items-center justify-between mr-4"
                        key={data.id}
                      >
                        <p>{data.nama}</p>
                        <p className="font-bold">({data.menit})</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex border-b my-1 py-1">
                  <div className="text-xs w-[45%] laptop:grid laptop:grid-cols-2 laptop:gap-x-10">
                    {foulTimA.map((data: fouls) => (
                      <div
                        className="flex items-center justify-between ml-4"
                        key={data.id}
                      >
                        <p className="font-bold">({data.menit})</p>
                        <p>{data.nama}</p>
                      </div>
                    ))}
                  </div>
                  <div className="w-[10%] flex justify-center mx-6 text-slate-600">
                    <MdOutlineSports size={20} />
                  </div>
                  <div className="text-xs w-[45%] text-end laptop:grid laptop:grid-cols-2 laptop:gap-x-10">
                    {foulTimB.map((data: fouls) => (
                      <div
                        className="flex items-center justify-between mr-4"
                        key={data.id}
                      >
                        <p>{data.nama}</p>
                        <p className="font-bold">({data.menit})</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-sm laptop:text-[14px] text-center mt-4">
                  <p className="font-bold">Kick Off : {match?.pukul}</p>
                  <p className="">{match?.tanggal}</p>
                  <p className="">{match?.venue}</p>
                  <p className="">Cat : {match?.nomorTanding}</p>
                  <p className="">Round : {match?.babak}</p>
                </div>
              </div>
            </div>
            <div className="bg-stone-100 rounded-xl my-2 mx-2">
              <div className="px-2 py-6">
                <div className="text-center font-bold text-xl my-2">
                  Match Stats
                </div>
                <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                  <div className="w-[40%] text-center font-bold">
                    <p>{scoreA.length}</p>
                  </div>
                  <div className="w-[20%] flex justify-center mx-6">
                    <div className="text-center">Goals</div>
                  </div>
                  <div className="w-[40%] text-center font-bold">
                    <p>{scoreB.length}</p>
                  </div>
                </div>
                <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                  <div className="w-[40%] text-center font-bold">
                    <p>{match?.shootA}</p>
                  </div>
                  <div className="w-[20%] flex justify-center mx-6">
                    <div className="text-center">Shoots</div>
                  </div>
                  <div className="w-[40%] text-center font-bold">
                    <p>{match?.shootB}</p>
                  </div>
                </div>
                <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                  <div className="w-[40%] text-center font-bold">
                    <p>{match?.shootOnGoalA}</p>
                  </div>
                  <div className="w-[20%] flex justify-center mx-6">
                    <div className="text-center">Shoots On Goal</div>
                  </div>
                  <div className="w-[40%] text-center font-bold">
                    <p>{match?.shootOnGoalB}</p>
                  </div>
                </div>
                <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                  <div className="w-[40%] text-center font-bold">
                    <p>{match?.ballPossA} %</p>
                  </div>
                  <div className="w-[20%] flex justify-center mx-6">
                    <div className="text-center">Ball Poss</div>
                  </div>
                  <div className="w-[40%] text-center font-bold">
                    <p>{match?.ballPossB} %</p>
                  </div>
                </div>
                <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                  <div className="w-[40%] text-center font-bold">
                    <p>{foulA.length}</p>
                  </div>
                  <div className="w-[20%] flex justify-center mx-6">
                    <div className="text-center">Fouls</div>
                  </div>
                  <div className="w-[40%] text-center font-bold">
                    <p>{foulB.length}</p>
                  </div>
                </div>
                <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                  <div className="w-[40%] text-center font-bold">
                    <p>{yellowA.length}</p>
                  </div>
                  <div className="w-[20%] flex justify-center mx-6">
                    <div className="text-center">Yellow Card</div>
                  </div>
                  <div className="w-[40%] text-center font-bold">
                    <p>{yellowB.length}</p>
                  </div>
                </div>
                <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                  <div className="w-[40%] text-center font-bold">
                    <p>{redA.length}</p>
                  </div>
                  <div className="w-[20%] flex justify-center mx-6">
                    <div className="text-center">Red Card</div>
                  </div>
                  <div className="w-[40%] text-center font-bold">
                    <p>{redB.length}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl my-2 border mx-2">
              <div className="px-2 py-6">
                <div className="text-center font-bold text-xl my-2">
                  Team Stats
                </div>
                <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                  <div className="w-[40%] text-center font-bold">
                    <p>{golTimA.length}</p>
                  </div>
                  <div className="w-[20%] flex justify-center mx-6">
                    <div className="text-center">Goals</div>
                  </div>
                  <div className="w-[40%] text-center font-bold">
                    <p>{golTimB.length}</p>
                  </div>
                </div>
                <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                  <div className="w-[40%] text-center font-bold">
                    <p>{bobolTimA.length}</p>
                  </div>
                  <div className="w-[20%] flex justify-center mx-6">
                    <div className="text-center">Kebobolan</div>
                  </div>
                  <div className="w-[40%] text-center font-bold">
                    <p>{bobolTimB.length}</p>
                  </div>
                </div>
                <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                  <div className="w-[40%] text-center font-bold">
                    <p>{foulTimA.length}</p>
                  </div>
                  <div className="w-[20%] flex justify-center mx-6">
                    <div className="text-center">Fouls Team</div>
                  </div>
                  <div className="w-[40%] text-center font-bold">
                    <p>{foulTimB.length}</p>
                  </div>
                </div>
                <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                  <div className="w-[40%] text-center font-bold">
                    <p>{yellowTimA.length}</p>
                  </div>
                  <div className="w-[20%] flex justify-center mx-6">
                    <div className="text-center">Yellow Cards</div>
                  </div>
                  <div className="w-[40%] text-center font-bold">
                    <p>{yellowTimB.length}</p>
                  </div>
                </div>
                <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                  <div className="w-[40%] text-center font-bold">
                    <p>{redTimA.length}</p>
                  </div>
                  <div className="w-[20%] flex justify-center mx-6">
                    <div className="text-center">Red Cards</div>
                  </div>
                  <div className="w-[40%] text-center font-bold">
                    <p>{redTimB.length}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="">
              <p className="text-center bg-stone-100 p-2 text-xl font-bold">
                Referee
              </p>
              <div className="grid grid-cols-4 gap-1 my-2">
                {matchRef.map((ref) => (
                  <div className="mx-1 text-center" key={ref.id}>
                    <Link href={`/teams/referee/pemain/${ref.idReferee}`}>
                      <ImageEvent
                        src={ref.foto}
                        alt="ref"
                        width={80}
                        height={80}
                        myClass="w-[80px]"
                      />
                      <div className="text-xs font-bold">{ref.nama}</div>
                      <div className="text-xs">{ref.jabatan}</div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full flex justify-between">
              <div className="bg-white rounded-xl my-2 p-2 w-[50%]">
                <div className="">
                  <div className="font-bold p-1 border-b bg-stone-100 text-center">
                    {match?.timA}
                  </div>
                  {lineUpA?.map((item: pemain) => {
                    const yellow = yellowTimA.filter(
                      (y) => y.idPemain === item.id,
                    );
                    const red = redTimA.filter((r) => r.idPemain === item.id);
                    const goal = golTimA.filter((g) => g.idPemain === item.id);
                    return (
                      <div className="flex items-center m-1 p-1" key={item.id}>
                        <div className="flex w-[70%] items-center w-full">
                          <div className="w-[40%]">
                            <Link href={`/teams/pemain/${item.id}`}>
                              <ImageEvent
                                src={item.keyFoto}
                                alt=""
                                width={100}
                                height={100}
                                myClass="rounded-md"
                              />
                            </Link>
                          </div>
                          <div className="w-[60%] ml-2">
                            <p className="text-md font-bold">
                              {item.noPunggung}
                            </p>
                            <Link href={`/teams/pemain/${item.id}`}>
                              <p className="text-xs font-bold border-b my-0.5">
                                {item.nama}
                              </p>
                            </Link>
                            <div className="flex justify-around items-center text-[10px]">
                              <p className="">Gol: {goal?.length}</p>
                              <p className="bg-yellow-400 py-0.5 px-2 rounded-sm">
                                {yellow?.length}
                              </p>
                              <p className="bg-red-600 text-white py-0.5 px-2 rounded-sm">
                                {red?.length}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="bg-white rounded-xl my-2 p-2 w-[50%]">
                <div className="">
                  <div className="font-bold p-1 border-b bg-stone-100 text-center">
                    {match?.timB}
                  </div>
                  {lineUpB?.map((item: pemain) => {
                    const yellow = yellowTimB.filter(
                      (y) => y.idPemain === item.id,
                    );
                    const red = redTimB.filter((r) => r.idPemain === item.id);
                    const goal = golTimB.filter((g) => g.idPemain === item.id);
                    return (
                      <div className="flex items-center m-1 p-1" key={item.id}>
                        <div className="flex w-[70%] items-center w-full">
                          <div className="w-[40%]">
                            <Link href={`/teams/pemain/${item.id}`}>
                              <ImageEvent
                                src={item.keyFoto}
                                alt=""
                                width={100}
                                height={100}
                                myClass="rounded-md"
                              />
                            </Link>
                          </div>
                          <div className="w-[60%] ml-2">
                            <p className="text-md font-bold">
                              {item.noPunggung}
                            </p>
                            <Link href={`/teams/pemain/${item.id}`}>
                              <p className="text-xs font-bold border-b my-0.5">
                                {item.nama}
                              </p>
                            </Link>
                            <div className="flex justify-around items-center text-[10px]">
                              <p className="">Gol: {goal?.length}</p>
                              <p className="bg-yellow-400 py-0.5 px-2 rounded-sm">
                                {yellow?.length}
                              </p>
                              <p className="bg-red-600 text-white py-0.5 px-2 rounded-sm">
                                {red?.length}
                              </p>
                            </div>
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
    </div>
  );
};

export default ResultMatchPage;
