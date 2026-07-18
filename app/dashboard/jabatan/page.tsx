"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { jabatan } from "@prisma/client";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { BiEditAlt } from "react-icons/bi";
import { DeleteButtonJabatan } from "@/components/dashboard/jabatan/button";

const CompetitionPage = () => {
  const [jabatan, setJabatan] = useState<jabatan[]>([]);
  const [title, setTitle] = useState<jabatan[]>([]);
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setJabatan(data.jabatan);
          setTitle(data.title);
        });
    };
    fetching(`/api/dashboard/jabatan`);
  }, []);

  return (
    <div className="">
      <ScrollToTop />
      <div className="laptop:mb-10">
        <div className="flex justify-between m-4">
          <Link
            href={`/dashboard/jabatan/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        {jabatan.map((jab) => {
          const list = title.filter((dt) => dt.kategori === jab.kategori);
          return (
            <div className="" key={jab.id}>
              <div className="flex justify-between m-4">
                <div className="text-center font-bold text-[18px] laptop:text-[22px]">
                  {jab.kategori.toUpperCase()}
                </div>
              </div>
              <div className="flex bg-stone-100 text-sm items-center py-2 w-full font-bold">
                <div className="w-[10%] px-2 laptop:px-4">No</div>
                <div className="w-[50%] px-2 laptop:px-4">Title</div>
                <div className="flex items-center justify-between w-[40%] px-2">
                  Action
                </div>
              </div>
              <div className="my-4 laptop:mx-20">
                {list.map((item: jabatan, no: any) => (
                  <div
                    className="flex even:bg-stone-100 text-sm items-center p-1 w-full"
                    key={item.id}
                  >
                    <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
                    <div className="w-[50%]">{item.title}</div>
                    <div className="flex items-center justify-between w-[40%] px-2">
                      <Link
                        href={`/dashboard/jabatan/edit?id=${item.id}`}
                        className="text-sm w-full hover:bg-gray-100 text-center mx-1 flex justify-center"
                      >
                        <BiEditAlt size={20} className="text-stone-500" />
                      </Link>
                      <DeleteButtonJabatan id={item.id} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CompetitionPage;
