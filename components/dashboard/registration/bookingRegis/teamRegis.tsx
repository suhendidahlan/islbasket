import { DeleteButtonBookingRegis } from "@/components/registration/booking/button";
import type { bookingRegis } from "@prisma/client";
import React from "react";

interface Props {
  undangan: bookingRegis[];
  non: bookingRegis[];
}

const TeamRegisList = ({ undangan, non }: Props) => {
  return (
    <div className="">
      <div className="">
        <div className="">TIM UNDANGAN</div>
        <div className="flex bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-1 laptop:px-4">No</div>
          <div className="w-[20%]">Tim Sekolah</div>
          <div className="w-[20%] laptop:w-[20%] px-1">Nama</div>
          <div className="w-[20%] px-1 hidden laptop:block">Jabatan</div>
          <div className="w-[20%] px-1 hidden laptop:block">No Telp</div>
          <div className="flex items-center justify-between w-[30%] laptop:w-[10%] px-1">
            Action
          </div>
        </div>
        <div className="my-4">
          {undangan.map(async (item: bookingRegis, no: any) => {
            return (
              <div
                className="flex border-b text-sm items-center px-1 py-3 w-full"
                key={item.id}
              >
                <div className="w-[10%] px-1 laptop:px-4">{no + 1} .</div>
                <div className="w-[20%] laptop:w-[20%] px-1">
                  {item.timSekolah}
                </div>
                <div className="w-[20%] px-1 hidden laptop:block">
                  {item.nama}
                </div>
                <div className="w-[20%] px-1 hidden laptop:block">
                  {item.jabatan}
                </div>
                <div className="w-[20%] px-1 hidden laptop:block">
                  {item.noTelp}
                </div>
                <div className="w-[10%] px-1">
                  <DeleteButtonBookingRegis id={item.id} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="">
        <div className="">TIM NON UNDANGAN</div>
        <div className="flex bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-1 laptop:px-4">No</div>
          <div className="w-[20%]">Tim Sekolah</div>
          <div className="w-[20%] laptop:w-[20%] px-1">Nama</div>
          <div className="w-[20%] px-1 hidden laptop:block">Jabatan</div>
          <div className="w-[20%] px-1 hidden laptop:block">No Telp</div>
          <div className="flex items-center justify-between w-[30%] laptop:w-[10%] px-1">
            Action
          </div>
        </div>
        <div className="my-4">
          {non.map(async (item: bookingRegis, no: any) => {
            return (
              <div
                className="flex border-b text-sm items-center px-1 py-3 w-full"
                key={item.id}
              >
                <div className="w-[10%] px-1 laptop:px-4">{no + 1} .</div>
                <div className="w-[20%] laptop:w-[20%] px-1">
                  {item.timSekolah}
                </div>
                <div className="w-[20%] px-1 hidden laptop:block">
                  {item.nama}
                </div>
                <div className="w-[20%] px-1 hidden laptop:block">
                  {item.jabatan}
                </div>
                <div className="w-[20%] px-1 hidden laptop:block">
                  {item.noTelp}
                </div>
                <div className="w-[10%] px-1">
                  <DeleteButtonBookingRegis id={item.id} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TeamRegisList;
