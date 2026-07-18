import React from "react";
import Image from "next/image";
import Link from "next/link";
import { pemainDok } from "@prisma/client";
import {
  getDataPemainDokByIdVendor,
  getDataVendorById,
} from "@/components/dashboard/dokumentasi/data";
import CreateFormManyPemainDok from "@/components/dashboard/dokumentasi/createFormMany";
import { DeleteButtonPemainDok } from "@/components/dashboard/dokumentasi/button";
import { ImageEvent } from "@/components/pageComponent/image/event";

const ListPemainsPage = async ({ params }: { params: { id: string } }) => {
  const team: any = await getDataVendorById(params.id);
  const pemain = await getDataPemainDokByIdVendor(params.id);

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold">
            SQUAD LIST ({team?.namaVendor})
          </div>
        </div>
        <div className="pb-2 mx-2">
          <CreateFormManyPemainDok team={team} />
        </div>
        <div className="m-2">
          {pemain.map((item: pemainDok, no: any) => (
            <div
              className="flex justify-around border-b mx-4 text-sm items-center p-1"
              key={item.id}
            >
              <div className="">{no + 1}</div>
              {/* <Image
                src={item.foto}
                alt=""
                width={100}
                height={100}
                className="rounded-t-md w-[50px] h-full"
              /> */}
              <ImageEvent
                src={item.keyFoto}
                alt=""
                width={100}
                height={100}
                myClass="rounded-t-md w-[50px] h-full"
              />
              <div className="">{item.nama}</div>
              <div className="flex items-center justify-between">
                <DeleteButtonPemainDok id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ListPemainsPage;
