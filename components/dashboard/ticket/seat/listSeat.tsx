"use client";
import { nomorSeat } from "@prisma/client";
import React, { useState } from "react";
import { DeleteButtonSeat } from "./button";

interface Props {
  seat: nomorSeat[];
}

const ListSeat = ({ seat }: Props) => {
  const [dataDelMany, setDataDelMany] = useState([]);
  return (
    <div className="">
      {seat.map((item: nomorSeat, no: any) => (
        <div
          className="flex justify-around items-center mx-4 my-1"
          key={item.id}
        >
          <div className="w-[90%] flex text-sm">
            <input
              type="radio"
              value={item.id}
              onClick={(e: any) => setDataDelMany(e.target.value)}
            />
            <div className="p-1">{no + 1}</div>
            <div className="p-1 w-full font-bold">{item.title}</div>
          </div>
          <div className="w-[10%] flex justify-center items-center">
            <DeleteButtonSeat id={item.id} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ListSeat;
