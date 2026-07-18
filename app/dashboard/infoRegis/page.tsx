import React from "react";
import Image from "next/image";
import Link from "next/link";
import { infoRegis } from "@prisma/client";
import { getDataInfoRegis } from "@/components/registration/booking/data";
import { DeleteButtonInfoRegis } from "@/components/dashboard/registration/infoRegis/button";
import { BiEditAlt } from "react-icons/bi";
import {
  getDataInfoRegisAkun,
  getDataInfoRegisPoster,
} from "@/components/dashboard/registration/infoRegis/data";

export const dynamic = "force-dynamic";

const ListTeamPage = async () => {
  const poster = await getDataInfoRegisPoster();
  const akun = await getDataInfoRegisAkun();
  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            INFO REGISTRATION
          </div>
          <Link
            href={`/dashboard/infoRegis/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            POSTER
          </div>
          {poster.map((item: infoRegis) => (
            <div className="my-4" key={item.id}>
              <h2 className="font-bold mb-2 bg-stone-100 px-2 py-3">
                {item.title}
              </h2>
              <div className="text-sm text-justify">
                <p dangerouslySetInnerHTML={{ __html: item.isi }}></p>
              </div>
              <div className="flex items-center justify-between my-3">
                <Link
                  href={`/dashboard/infoRegis/edit/${item.id}`}
                  className="text-sm bg-gray-50 rounded-bl-md w-full hover:bg-gray-100 text-center mx-1 flex justify-center"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonInfoRegis id={item.id} />
              </div>
            </div>
          ))}
        </div>
        <div className="m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            AKUN TIM
          </div>
          {akun.map((item: infoRegis) => (
            <div className="my-4" key={item.id}>
              <h2 className="font-bold mb-2 bg-stone-100 px-2 py-3">
                {item.title}
              </h2>
              <div className="text-sm text-justify">
                <p dangerouslySetInnerHTML={{ __html: item.isi }}></p>
              </div>
              <div className="flex items-center justify-between my-3">
                <Link
                  href={`/dashboard/infoRegis/edit/${item.id}`}
                  className="text-sm bg-gray-50 rounded-bl-md w-full hover:bg-gray-100 text-center mx-1 flex justify-center"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonInfoRegis id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ListTeamPage;
