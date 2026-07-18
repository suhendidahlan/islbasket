"use client";
import { pertandingan } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { FiArrowRight, FiEdit3 } from "react-icons/fi";
import { BgNomorTanding, DeleteButtonPertandingan } from "./button";

interface Props {
  item: pertandingan;
  bgWarna: string | undefined;
  text: string | undefined;
}

const ListMatchesSetUp = ({ item, bgWarna, text }: Props) => {
  const [hover, setHover] = useState(false);
  return (
    <div className="">
      <div
        className={
          hover
            ? `mx-2 hover:bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/90 to-90% cursor-pointer`
            : `mx-2 cursor-pointer`
        }
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div className="flex items-center laptop:px-5">
          <div
            className={`${bgWarna} ${text} w-[10%] text-[10px] laptop:text-[14px] rounded-md leading-[10px] p-1 m-1 text-center tracking-wider font-bold`}
          >
            {item.nomorTanding}
          </div>
          <div className="w-[80%] flex items-center border-b py-2 laptop:py-3">
            <div className="flex items-center w-[42%]">
              <Link
                href={`/matches/setUpResult?idMatch=${item.id}`}
                className={`w-[80%] text-end text-[11px] leading-[10px] px-2 text-center tracking-wide font-bold laptop:text-[15px] ${
                  hover ? `text-white` : `text-slate-800`
                }`}
              >
                {item.timA}
              </Link>
              <div className="w-[20%] flex justify-center">
                <Image
                  src={item.logoA}
                  alt=""
                  width={100}
                  height={100}
                  className="w-[40px]"
                />
              </div>
            </div>
            <div className="w-[16%] text-center mx-2 font-bold">
              {item.scoreA !== "-" || item.scoreB !== "-" ? (
                <div className="text-[13px] laptop:text-[18px] leading-[11px] px-1 py-2 text-white rounded-md bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/90 to-90%">
                  {item.scoreA} - {item.scoreB}
                </div>
              ) : (
                <div
                  className={
                    hover
                      ? `text-[11px] laptop:text-[16px] laptop:font-bold leading-[11px] p-1 laptop:p-2 border border-white text-white rounded-md`
                      : `text-[11px] laptop:text-[16px] laptop:font-bold leading-[11px] p-1 laptop:p-2 border border-stone-300 rounded-md`
                  }
                >
                  {item.pukul}
                </div>
              )}
            </div>
            <div className="flex items-center w-[42%]">
              <div className="w-[20%] flex justify-center">
                <Image
                  src={item.logoB}
                  alt=""
                  width={100}
                  height={100}
                  className="w-[40px]"
                />
              </div>
              <Link
                href={`/matches/setUpResult?idMatch=${item.id}`}
                className={`w-[80%] text-start text-[11px] leading-[10px] px-2 text-center tracking-wide font-bold laptop:text-[15px] ${
                  hover ? `text-white` : `text-slate-800`
                }`}
              >
                {item.timB}
              </Link>
            </div>
          </div>
          <div className="hidden laptop:flex laptop:text-[13px]/3">
            <div className="italic">{item.babak}</div>
            <div className="">at {item.venue}</div>
          </div>
          <div className="w-[10%] flex justify-center">
            <Link href={`/matches/setUpResult?idMatch=${item.id}`}>
              <FiArrowRight
                className={
                  hover
                    ? `text-white delay-100 duration-200 ease-out`
                    : `opacity-50`
                }
                size={hover ? 20 : 16}
              />
            </Link>
          </div>
          <div className="w-[10%] flex justify-center items-center">
            <Link href={`/dashboard/matches/game/edit/${item.id}`}>
              <FiEdit3 className="opacity-50" />
            </Link>
          </div>
          <div className="w-[10%] flex justify-center items-center">
            <DeleteButtonPertandingan id={item.id} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListMatchesSetUp;
