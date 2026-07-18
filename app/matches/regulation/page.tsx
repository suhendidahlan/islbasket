"use client";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import { dokumen } from "@prisma/client";
import Link from "next/link";
import Image from "next/image";

const RegulationPage = () => {
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [regulasi, setRegulasi] = useState<dokumen[]>([]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setRegulasi(data.regulasi);
        });
    };
    fetching(`/api/competition/regulasi`);
  }, []);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="my-10 laptop:mt-10 laptop:flex laptop:justify-center">
        <div className="laptop:w-[80%]">
          <div className="m-2 font-bold bg-stone-100 p-2">REGULATION LIST</div>
          <div className="grid grid-cols-1 gap-10 my-5">
            {regulasi.map((item: dokumen) => (
              <div className="flex justify-center" key={item.id}>
                <div className="">
                  <div className="flex justify-center">
                    <Link href={`/matches/regulation/${item.id}`}>
                      <Image
                        src={item.gambar}
                        alt="reg"
                        width={200}
                        height={200}
                        className="w-[200px] rounded-xl active:bg-blue-200"
                      />
                    </Link>
                  </div>
                  <div className="text-center mt-2 font-bold active:bg-blue-200">
                    <Link href={`/matches/regulation/${item.id}`}>
                      {item.title}
                    </Link>
                  </div>
                  <p className="text-center text-xs text-stone-600">
                    ( {item.subTitle} )
                  </p>
                  <div className="flex justify-center my-2 text-sm underline active:bg-blue-200">
                    <Link href={item.filePdf}>Klik Download</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegulationPage;
