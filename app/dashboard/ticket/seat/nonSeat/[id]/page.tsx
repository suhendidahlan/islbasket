import React from "react";
import Image from "next/image";
import Link from "next/link";
import { nomorSeat } from "@prisma/client";
import { getDataSeatByIdKategoriTiket } from "@/components/dashboard/ticket/seat/data";
import { notFound } from "next/navigation";
import { getDataKategoriTiketById } from "@/components/dashboard/ticket/kategori/data";
import { DeleteButtonSeat } from "@/components/dashboard/ticket/seat/button";
import CreateFormNon from "@/components/dashboard/ticket/seat/createFormNon";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const tiket = await getDataKategoriTiketById(params.id);
  const seat = await getDataSeatByIdKategoriTiket(params.id);
  if (!seat) return notFound;

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold">Set Kursi Non Seat</div>
        </div>
        <div className="">
          <CreateFormNon data={tiket} />
        </div>
        <div className="">
          {seat.map((item: nomorSeat, no: any) => (
            <div className="mx-4 my-1" key={item.id}>
              <div className="w-[90%] flex text-sm">
                <div className="p-1">{no + 1}</div>
                <div className="p-1 w-full font-bold">{item.title}</div>
              </div>
              <div className="">
                <div className="">Jumlah : {item.jmlNonSeatJual}</div>
                <div className="">Terjual : {item.jmlNonSeatBeli}</div>
              </div>
              <div className="w-[10%] flex justify-center items-center">
                <DeleteButtonSeat id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
