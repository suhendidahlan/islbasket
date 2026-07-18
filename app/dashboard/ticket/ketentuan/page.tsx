import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ketentuanTiket } from "@prisma/client";
import { DeleteButtonKetentuanTiket } from "@/components/dashboard/ticket/ketentuan/button";
import {
  getDataKetentuanKhususTiket,
  getDataKetentuanUmum,
} from "@/components/dashboard/ticket/ketentuan/data";

export const dynamic = "force-dynamic";

const ListTeamPage = async () => {
  const ketentuanUmum = await getDataKetentuanUmum();
  const ketentuanTiket = await getDataKetentuanKhususTiket();
  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            KETENTUAN TICKET
          </div>
          <Link
            href={`/dashboard/ticket/ketentuan/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="m-4">
          <div className="bg-stone-100 text-center font-bold text-[18px] laptop:text-[22px]">
            UMUM
          </div>
          {ketentuanUmum.map((item: ketentuanTiket) => (
            <div className=" " key={item.id}>
              <h2 className="font-bold mb-2">{item.title}</h2>
              <div className="text-sm text-justify">
                <p dangerouslySetInnerHTML={{ __html: item.isi }}></p>
              </div>
              <div className="flex items-center justify-between">
                <Link
                  href={`/dashboard/ticket/ketentuan/edit/${item.id}`}
                  className="text-sm bg-gray-50 rounded-bl-md w-full hover:bg-gray-100 text-center mx-1"
                >
                  Edit
                </Link>
                <DeleteButtonKetentuanTiket id={item.id} />
              </div>
            </div>
          ))}
        </div>
        <div className="m-4">
          <div className="bg-stone-100 text-center font-bold text-[18px] laptop:text-[22px]">
            KHUSUS TICKETING
          </div>
          {ketentuanTiket.map((item: ketentuanTiket) => (
            <div className=" " key={item.id}>
              <h2 className="font-bold mb-2">{item.title}</h2>
              <div className="text-sm text-justify">
                <p dangerouslySetInnerHTML={{ __html: item.isi }}></p>
              </div>
              <div className="flex items-center justify-between">
                <Link
                  href={`/dashboard/ticket/ketentuan/edit/${item.id}`}
                  className="text-sm bg-gray-50 rounded-bl-md w-full hover:bg-gray-100 text-center mx-1"
                >
                  Edit
                </Link>
                <DeleteButtonKetentuanTiket id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ListTeamPage;
