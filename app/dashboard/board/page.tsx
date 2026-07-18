import React from "react";
import Image from "next/image";
import Link from "next/link";
import { boardCommittee } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import {
  getDataBoardCrew,
  getDataBoardKoor,
  getDataBoardPT,
} from "@/components/dashboard/about/board/data";
import { DeleteButtonBoard } from "@/components/dashboard/about/board/button";

export const dynamic = "force-dynamic";

const BoardAdminPage = async () => {
  const exoff = await getDataBoardPT();
  const koor = await getDataBoardKoor();
  const crew = await getDataBoardCrew();
  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            BOARD LIST
          </div>
          <Link
            href={`/dashboard/board/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            EX-OFFICIO
          </div>
          <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 w-full font-bold">
            <div className="w-[10%] px-2 laptop:px-4">No</div>
            <div className="w-[10%]">Foto</div>
            <div className="w-[30%] px-2">Nama Lengkap</div>
            <div className="w-[30%] px-2">Jabatan</div>
            <div className="flex items-center justify-between w-[20%] px-2">
              Action
            </div>
          </div>
          <div className="my-4">
            {exoff.map((item: boardCommittee, no: any) => (
              <div
                className="flex border-b mx-4 text-sm items-center p-1 w-full"
                key={item.id}
              >
                <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
                <div className="w-[10%]">
                  <Image
                    src={item.foto}
                    alt=""
                    width={100}
                    height={100}
                    className="rounded-md w-[50px] h-full"
                  />
                </div>
                <div className="w-[30%] px-2">
                  <Link href={`/dashboard/competition/regional/${item.id}`}>
                    {item.nama}
                  </Link>
                </div>
                <div className="w-[30%] px-2">{item.jabatan}</div>
                <div className="flex items-center justify-between w-[20%] px-2">
                  <Link
                    href={`/dashboard/board/edit/${item.id}`}
                    className="w-full hover:opacity-50 mx-1 p-1"
                  >
                    <BiEditAlt size={20} className="text-stone-500" />
                  </Link>
                  <DeleteButtonBoard id={item.id} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            COORDINATOR (PIC)
          </div>
          <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 w-full font-bold">
            <div className="w-[10%] px-2 laptop:px-4">No</div>
            <div className="w-[10%]">Foto</div>
            <div className="w-[30%] px-2">Nama Lengkap</div>
            <div className="w-[30%] px-2">Jabatan</div>
            <div className="flex items-center justify-between w-[20%] px-2">
              Action
            </div>
          </div>
          <div className="my-4">
            {koor.map((item: boardCommittee, no: any) => (
              <div
                className="flex border-b mx-4 text-sm items-center p-1 w-full"
                key={item.id}
              >
                <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
                <div className="w-[10%]">
                  <Image
                    src={item.foto}
                    alt=""
                    width={100}
                    height={100}
                    className="rounded-md w-[50px] h-full"
                  />
                </div>
                <div className="w-[30%] px-2">
                  <Link href={`/dashboard/competition/regional/${item.id}`}>
                    {item.nama}
                  </Link>
                </div>
                <div className="w-[30%] px-2">{item.jabatan}</div>
                <div className="flex items-center justify-between w-[20%] px-2">
                  <Link
                    href={`/dashboard/board/edit/${item.id}`}
                    className="w-full hover:opacity-50 mx-1 p-1"
                  >
                    <BiEditAlt size={20} className="text-stone-500" />
                  </Link>
                  <DeleteButtonBoard id={item.id} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            CREWS
          </div>
          <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 w-full font-bold">
            <div className="w-[10%] px-2 laptop:px-4">No</div>
            <div className="w-[10%]">Foto</div>
            <div className="w-[30%] px-2">Nama Lengkap</div>
            <div className="w-[30%] px-2">Jabatan</div>
            <div className="flex items-center justify-between w-[20%] px-2">
              Action
            </div>
          </div>
          <div className="my-4">
            {crew.map((item: boardCommittee, no: any) => (
              <div
                className="flex border-b mx-4 text-sm items-center p-1 w-full"
                key={item.id}
              >
                <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
                <div className="w-[10%]">
                  <Image
                    src={item.foto}
                    alt=""
                    width={100}
                    height={100}
                    className="rounded-md w-[50px] h-full"
                  />
                </div>
                <div className="w-[30%] px-2">
                  <Link href={`/dashboard/competition/regional/${item.id}`}>
                    {item.nama}
                  </Link>
                </div>
                <div className="w-[30%] px-2">{item.jabatan}</div>
                <div className="flex items-center justify-between w-[20%] px-2">
                  <Link
                    href={`/dashboard/board/edit/${item.id}`}
                    className="w-full hover:opacity-50 mx-1 p-1"
                  >
                    <BiEditAlt size={20} className="text-stone-500" />
                  </Link>
                  <DeleteButtonBoard id={item.id} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoardAdminPage;
