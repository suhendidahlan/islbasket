"use client";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import Image from "next/image";
import { aboutus, boardCommittee, User } from "@prisma/client";
import Link from "next/link";
import bgImage1 from "@/public/bgimage1.jpg";

const AboutUsPage = () => {
  const [about, setAbout] = useState<aboutus[]>([]);
  const [exoff, setExoff] = useState<boardCommittee[]>([]);
  const [crew, setCrew] = useState<boardCommittee[]>([]);
  const [vol, setVol] = useState<boardCommittee[]>([]);
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setAbout(data.about);
        setExoff(data.exoff);
        setCrew(data.crew);
        setVol(data.vol);
      });
  };
  useEffect(() => {
    fetching(`/api/about`);
  }, []);
  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="mb-10">
        <div
          className="mt-3 h-[130px] laptop:h-[230px] bg-center bg-cover"
          style={{ backgroundImage: `url(${bgImage1.src})` }}
        >
          <div className="bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% h-full place-content-end">
            <div className="font-bold text-white px-4 text-xl py-12 laptop:text-[42px] laptop:pl-20">
              ABOUT US
            </div>
          </div>
        </div>
        <div className="m-4">
          {about.map((item: aboutus) => (
            <div className=" " key={item.id}>
              <h2 className="font-bold mb-2">{item.title}</h2>
              <div className="text-sm text-justify">
                <p dangerouslySetInnerHTML={{ __html: item.isi }}></p>
              </div>
            </div>
          ))}
        </div>
        <div
          className={`${exoff.length > 0 || crew.length > 0 || vol.length > 0 ? `` : `hidden`}`}
        >
          <div className="font-bold mx-4 my-2 bg-stone-100 p-2">Board List</div>
          <div className="mb-8">
            <p
              className={`${exoff.length > 0 ? `text-center font-bold underline my-4` : `hidden`}`}
            >
              Ex-Officio
            </p>
            <div className="grid grid-cols-2 gap-y-4">
              {exoff.map((item: boardCommittee) => (
                <div className="" key={item.id}>
                  <div className="flex justify-center">
                    <Link href={item.foto}>
                      <Image
                        src={item.foto}
                        alt="reg"
                        width={100}
                        height={100}
                        className="w-[100px] rounded-xl"
                      />
                    </Link>
                  </div>
                  <div className="my-2">
                    <p className="text-sm text-center">{item.nama}</p>
                    <p className="text-xs text-stone-500 text-center">
                      ( {item.jabatan} )
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mb-8 mx-4">
            <p
              className={`${crew.length > 0 ? `text-center font-bold underline my-4` : `hidden`}`}
            >
              Coordinator ( PIC )
            </p>
            <div className="">
              {crew.map((item: boardCommittee, no: any) => (
                <div className="w-full flex my-1" key={item.id}>
                  <div className="w-[10%]">{no + 1}</div>
                  <div className="flex justify-center w-[30%]">
                    <Link href={item.foto}>
                      <Image
                        src={item.foto}
                        alt="reg"
                        width={100}
                        height={100}
                        className="w-[60px] rounded-md"
                      />
                    </Link>
                  </div>
                  <div className="my-2 w-[60%]">
                    <p className="text-sm">{item.nama}</p>
                    <p className="text-xs text-stone-500">( {item.jabatan} )</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mb-8 mx-4">
            <p
              className={`${vol.length > 0 ? `text-center font-bold underline my-4` : `hidden`}`}
            >
              Crews
            </p>
            <div className="">
              {vol.map((item: boardCommittee, no: any) => (
                <div className="w-full flex my-1" key={item.id}>
                  <div className="w-[10%]">{no + 1}</div>
                  <div className="flex justify-center w-[30%]">
                    <Link href={item.foto}>
                      <Image
                        src={item.foto}
                        alt="reg"
                        width={100}
                        height={100}
                        className="w-[60px] rounded-md"
                      />
                    </Link>
                  </div>
                  <div className="my-2 w-[60%]">
                    <p className="text-sm">{item.nama}</p>
                    <p className="text-xs text-stone-500">( {item.jabatan} )</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;
