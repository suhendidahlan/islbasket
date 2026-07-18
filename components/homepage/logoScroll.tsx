"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { team } from "@prisma/client";
import {
  IoIosArrowDropleftCircle,
  IoIosArrowDroprightCircle,
} from "react-icons/io";

interface Props {
  list: team[];
}

const LogoScroll = ({ list }: Props) => {
  const [next, setNext] = useState(false);
  const [back, setBack] = useState(false);
  const itemRefs = useRef(new Map());
  const [indexMe, setIndexMe] = useState(0);
  useEffect(() => {
    const node = itemRefs.current.get(indexMe);
    if (node) {
      node.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [indexMe]);
  useEffect(() => {
    if (next) {
      if (indexMe == list.length) {
        setIndexMe(indexMe);
        setNext(false);
      } else {
        setIndexMe(indexMe + 1);
        setNext(false);
      }
    }
  }, [next]);
  useEffect(() => {
    if (back) {
      if (indexMe == 0) {
        setIndexMe(indexMe);
        setBack(false);
      } else {
        setIndexMe(indexMe - 1);
        setBack(false);
      }
    }
  }, [back]);
  return (
    <div className="container flex overflow-x-scroll min-w-full bg-stone-100 p-4">
      {list.map((item: team, i) => (
        <div
          className="mx-1 min-w-[80px]"
          key={item.id}
          ref={(el) => {
            if (el) {
              itemRefs.current.set(i, el);
            } else {
              itemRefs.current.delete(i);
            }
          }}
        >
          <Link href={`/teams/${item.id}`}>
            <Image
              src={item.logo}
              alt="logo"
              width={100}
              height={100}
              className="w-[80px] p-2 bg-white rounded-lg"
            />
          </Link>
        </div>
      ))}
      <div
        className={`active:bg-blue-200 absolute top-[300px] left-0 ${list.length == 0 ? `hidden` : ``}`}
        onClick={() => setBack(true)}
      >
        <IoIosArrowDropleftCircle size={35} className="opacity-50" />
      </div>
      <div
        className={`active:bg-blue-200 absolute top-[300px] right-0 ${list.length == 0 ? `hidden` : ``}`}
        onClick={() => setNext(true)}
      >
        <IoIosArrowDroprightCircle size={35} className="opacity-50" />
      </div>
    </div>
  );
};

export default LogoScroll;
