"use client";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import Image from "next/image";
import Link from "next/link";
import { notFound, useSearchParams } from "next/navigation";
import type { infoRegis, kompetisi } from "@prisma/client";

const InfoRegis = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [comp, setComp] = useState<kompetisi>();
  const [info, setInfo] = useState<infoRegis[]>([]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setComp(data.comp);
          setInfo(data.infoReg);
        });
    };
    fetching(`/api/registration?search=${search}`);
  }, []);
  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="my-5">
        <div className="flex justify-center">
          <Image
            src={comp?.poster || "/kosong.png"}
            alt=""
            width={100}
            height={100}
            className="w-[200px] rounded-md"
          />
        </div>
        <div className="text-center my-2 border-b mx-4">
          <h1 className="font-bold">{comp?.title}</h1>
          <p className="text-sm">{comp?.subTitle}</p>
        </div>
        <div className="m-4">
          {info.map((item: infoRegis) => (
            <div className=" " key={item.id}>
              <h2 className="font-bold mb-2">{item.title}</h2>
              <p
                className="text-sm text-justify"
                dangerouslySetInnerHTML={{ __html: item.isi }}
              ></p>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-6 my-3">
        <p className="text-sm">
          Silahkan Klik Link di bawah untuk melanjutkan tahap pendaftaran :
        </p>
        <p className="text-sm text-slate-500 italic mt-2">
          Click link below to procceed registration step :
        </p>
        <div
          className={
            comp?.isActivePoster === "on"
              ? "bg-sky-500 py-2 px-4 my-4 mx-10 text-center text-white rounded-md hover:bg-stone-500"
              : "hidden"
          }
        >
          <Link href={`/registration/booking?search=first`}>Daftar</Link>
        </div>
      </div>
    </div>
  );
};

export default InfoRegis;
