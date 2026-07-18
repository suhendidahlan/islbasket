"use client";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import { dokumen } from "@prisma/client";
import Link from "next/link";
import Image from "next/image";
import bgImage1 from "@/public/bgimage1.jpg";

const RegulationPage = ({ params }: { params: { id: string } }) => {
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [regulasi, setRegulasi] = useState<dokumen>();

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
    fetching(`/api/competition/regulasi/id?search=${params.id}`);
  }, []);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="my-8">
        <div
          className="mt-3 h-[130px] laptop:h-[230px] bg-center bg-cover"
          style={{ backgroundImage: `url(${bgImage1.src})` }}
        >
          <div className="bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% h-full place-content-end">
            <div className="font-bold text-white px-4 text-xl py-12 laptop:text-[42px] laptop:pl-20">
              {regulasi?.title}
            </div>
          </div>
        </div>
        <div className="m-4 text-sm">
          <p dangerouslySetInnerHTML={{ __html: regulasi?.isi || "" }}></p>
        </div>
      </div>
    </div>
  );
};

export default RegulationPage;
