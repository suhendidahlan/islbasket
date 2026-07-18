"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { fouls, pertandingan, redCard, yellowCard } from "@prisma/client";

interface Props {
  match: pertandingan;
  foulA: fouls[];
  foulB: fouls[];
  ycA: yellowCard[];
  ycB: yellowCard[];
  rcA: redCard[];
  rcB: redCard[];
}

const LatestMatch = () => {
  const [togle, setTogle] = useState(false);
  const [match, setMatch] = useState<pertandingan>();
  const [foulA, setFoulA] = useState<fouls[]>([]);
  const [foulB, setFoulB] = useState<fouls[]>([]);
  const [ycA, setYcA] = useState<yellowCard[]>([]);
  const [ycB, setYcB] = useState<yellowCard[]>([]);
  const [rcA, setRcA] = useState<redCard[]>([]);
  const [rcB, setRcB] = useState<redCard[]>([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setMatch(data.match);
          setFoulA(data.foulA);
          setFoulB(data.foulB);
          setYcA(data.ycA);
          setYcB(data.ycB);
          setRcA(data.rcA);
          setRcB(data.rcB);
          setLoading(false);
        });
    };
    fetching(`/api/home/latestMatch`);
  }, []);
  return (
    <div
      className={`bg-stone-500/75 py-5 duration-300 ease-out ${!match ? `-translate-x-full absolute` : ``}`}
    >
      <div
        className="text-white font-bold text-[30px]"
        onClick={() => setTogle(!togle)}
      >
        LATEST MATCH
      </div>

      <div className="flex justify-center my-2">
        <p
          className={
            !togle
              ? "bg-white/75 text-black rounded-l-md px-4 text-sm py-1 font-bold"
              : "text-white border border-white-1 rounded-l-md px-4 text-sm py-1 font-bold"
          }
          onClick={() => setTogle(!togle)}
        >
          Score
        </p>
        <p
          className={
            !togle
              ? "text-white border border-white-1 rounded-r-md px-4 text-sm py-1 font-bold"
              : "bg-white/75 text-black rounded-r-md px-4 text-sm py-1 font-bold"
          }
          onClick={() => setTogle(!togle)}
        >
          Statisics
        </p>
      </div>
      <div className="h-[220px]">
        <div
          className={
            !togle
              ? "delay-300 duration-300 ease-out"
              : "opacity-0 delay-300 ease-in duration-300"
          }
        >
          <div className="text-white text-xs my-4">
            <p className="font-bold">{match?.tanggal}</p>
            <p>
              {match?.venue} [ {match?.pukul} ] - {match?.babak} |{" "}
              {match?.nomorTanding}
            </p>
          </div>
          <div className="flex justify-center items-center">
            <div className="">
              <Link href={`/teams/${match?.idTeamA}`}>
                <Image
                  src={match?.logoA || "/kosong.png"}
                  alt="logo"
                  width={100}
                  height={100}
                  className="w-[70px]"
                />
              </Link>
            </div>
            <div className="text-white text-[50px] font-bold mx-4">
              {match?.scoreA} - {match?.scoreB}
            </div>
            <div className="">
              <Link href={`/teams/${match?.idTeamB}`}>
                <Image
                  src={match?.logoB || "/kosong.png"}
                  alt="logo"
                  width={100}
                  height={100}
                  className="w-[70px]"
                />
              </Link>
            </div>
          </div>
          <div
            onClick={() => setLoading(true)}
            className="active:bg-blue-200 text-black text-xs font-bold bg-white/50 border border-white-1 rounded-md mx-20 mt-5 p-1"
          >
            <Link href={`/matches/result/${match?.id}`}>
              {loading ? `Loading...` : `Lihat Selengkapnya`}
            </Link>
          </div>
        </div>
        <div className="absolute top-[310px] w-screen">
          <div
            className={
              togle
                ? "delay-300 duration-300 ease-out"
                : "opacity-0 delay-300 ease-in duration-300"
            }
          >
            <div className="text-white text-sm my-4 flex justify-center border-b mx-5">
              <p className="font-bold mx-1">{match?.timA}</p>
              <p className="font-bold mx-3">
                {match?.scoreA} - {match?.scoreB}
              </p>
              <p className="font-bold mx-1">{match?.timB}</p>
            </div>
            <div className="flex justify-center items-center text-white text-xs">
              <div className="font-bold">
                <p className="mb-1">{match?.shootA}</p>
                <p className="mb-1">{foulA ? foulA.length : 0}</p>
                <p className="mb-1">{ycA ? ycA.length : 0}</p>
                <p className="mb-1">{rcA ? rcA.length : 0}</p>
                <p className="mb-1">{match?.ballPossA} %</p>
              </div>
              <div className="mx-8">
                <p className="mb-1">Shoots</p>
                <p className="mb-1">Fouls</p>
                <p className="mb-1">Yellow Card</p>
                <p className="mb-1">Red Card</p>
                <p className="mb-1">Ball Poss</p>
              </div>
              <div className="font-bold">
                <p className="mb-1">{match?.shootB}</p>
                <p className="mb-1">{foulB ? foulB.length : 0}</p>
                <p className="mb-1">{ycB ? ycB.length : 0}</p>
                <p className="mb-1">{rcB ? rcB.length : 0}</p>
                <p className="mb-1">{match?.ballPossB} %</p>
              </div>
            </div>
            <div
              onClick={() => setLoading(true)}
              className="active:bg-blue-200 text-black text-xs font-bold bg-white/50 border border-white-1 rounded-md mx-20 mt-5 p-1"
            >
              <Link href={`/matches/result/${match?.id}`}>
                {loading ? `Loading...` : `Lihat Selengkapnya`}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LatestMatch;
