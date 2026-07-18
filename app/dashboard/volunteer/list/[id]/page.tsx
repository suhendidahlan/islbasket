import React from "react";
import Image from "next/image";
import Link from "next/link";
import { referee } from "@prisma/client";
import CreateFormMany from "@/components/dashboard/volunteer/createFormMany";
import { getDataVolunteerByIdRegional } from "@/components/dashboard/volunteer/data";
import { DeleteButtonVolunteer } from "@/components/dashboard/volunteer/button";
import { ImageEvent } from "@/components/pageComponent/image/event";

const ListPemainsPage = async ({ params }: { params: { id: string } }) => {
  const allRef = await getDataVolunteerByIdRegional(params.id);
  const kategori = allRef.filter((obj, i, arr) => {
    return arr.findIndex((dt) => dt.jabatan === obj.jabatan) === i;
  });

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold">VOLUNTEER LIST</div>
        </div>
        <div className="pb-2 mx-2">
          <CreateFormMany idRegional={params.id} />
        </div>
        <div className="m-2">
          {kategori.map((kat) => {
            const list = allRef.filter((ref) => ref.jabatan === kat.jabatan);
            return (
              <div className="" key={kat.id}>
                <div className="text-center font-bold bg-stone-100 p-2 mb-1">
                  {kat.jabatan}
                </div>
                {list.map((item: referee, no: any) => (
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
                      <DeleteButtonVolunteer id={item.id} />
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ListPemainsPage;
