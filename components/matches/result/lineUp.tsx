"use client";
import { pemain, redCard, scorer, yellowCard } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const LineUp = ({ pemain }: { pemain: pemain }) => {
  const [goal, setGoal] = useState<scorer[]>();
  const [yellow, setYellow] = useState<yellowCard[]>();
  const [red, setRed] = useState<redCard[]>();

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setGoal(data.goal);
        setYellow(data.yellow);
        setRed(data.red);
      });
  };
  useEffect(() => {
    fetching(`/api/competition/lineUp?id=${pemain.id}`);
  }, []);
  return (
    <div className="w-[60%] ml-2">
      <p className="text-md font-bold">{pemain.noPunggung}</p>
      <Link href={`/teams/pemain/${pemain.id}`}>
        <p className="text-xs font-bold border-b my-0.5">{pemain.nama}</p>
      </Link>
      <div className="flex justify-around items-center text-[10px]">
        <p className="">Gol: {goal?.length}</p>
        <p className="bg-yellow-400 py-0.5 px-2 rounded-sm">{yellow?.length}</p>
        <p className="bg-red-600 text-white py-0.5 px-2 rounded-sm">
          {red?.length}
        </p>
      </div>
    </div>
  );
};

export default LineUp;
