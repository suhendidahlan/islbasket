"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/pageComponent/navbar/page";
import Image from "next/image";
import { kategoriRegional, kompetisi, matchRef, referee } from "@prisma/client";
import bgImage1 from "@/public/bgimage1.jpg";
import { FiArrowRight } from "react-icons/fi";
import { TfiClose } from "react-icons/tfi";
import { ImageEvent } from "@/components/pageComponent/image/event";

const TeamIdPage = ({ params }: { params: { id: string } }) => {
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [com, setCom] = useState<kompetisi>();
  const [reg, setReg] = useState<kategoriRegional>();
  const [pemain, setPemain] = useState<referee[]>([]);
  const [category, setCategory] = useState<referee[]>([]);
  const [matchRef, setMatchRef] = useState<matchRef[]>([]);

  useEffect(() => {
    if (pemain.length > 0) {
      const ply = pemain.filter((obj, i, arr) => {
        return arr.findIndex((dt) => dt.jabatan === obj.jabatan) === i;
      });
      setCategory(ply);
    }
  }, [pemain]);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setCom(data.com);
        setReg(data.reg);
        setPemain(data.referee);
        setMatchRef(data.matchRef);
      });
  };

  useEffect(() => {
    fetching(`/api/teams/referee/id?search=${params.id}`);
  }, []);

  //profile pemain
  const [klikProfile, setKlikProfile] = useState(false);
  const [myPemainProfile, setMyPemainProfile] = useState<referee>();
  const [jmlPrt, setJmlPrt] = useState(0);
  useEffect(() => {
    if (myPemainProfile) {
      const jml = matchRef.filter((dt) => dt.idReferee === myPemainProfile.id);
      setJmlPrt(jml.length);
    }
  }, [myPemainProfile]);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="my-10 laptop:flex laptop:justify-center">
        <div className="laptop:w-[60%]">
          <div
            className="bg-center bg-cover m-2 rounded-2xl overflow-hidden"
            style={{ backgroundImage: `url(${bgImage1.src})` }}
          >
            <div className="p-4 laptop:p-8 bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% h-full place-content-end">
              <Image
                src={com?.logo || "/user.jpg"}
                alt=""
                width={100}
                height={100}
                className="w-[60px]"
              />
              <div className="text-white font-bold mt-2 text-[18px]">
                {com?.title}
              </div>
              <div className="text-white text-[12px]">{reg?.title}</div>
            </div>
          </div>
          <div className="laptop:grid laptop:grid-cols-2 laptop:gap-5">
            <div className="m-4">
              {category.map((cat) => {
                const pemains = pemain.filter(
                  (dt) => dt.jabatan === cat.jabatan,
                );
                return (
                  <div className="my-4" key={cat.id}>
                    <div className="font-bold border-b px-2 laptop:text-xl my-2">
                      {cat.jabatan.toUpperCase()}
                    </div>
                    {pemains.map((item) => (
                      <div className="flex items-center w-full" key={item.id}>
                        <div className={`flex items-center my-2 w-[80%]`}>
                          <div
                            className="cursor-pointer"
                            onClick={() => {
                              setKlikProfile(true);
                              setMyPemainProfile(item);
                            }}
                          >
                            <ImageEvent
                              src={item.keyFoto}
                              alt=""
                              width={100}
                              height={100}
                              myClass="w-[40px] laptop:w-[70px] rounded-md mb-1"
                            />
                          </div>

                          <div className="ml-3 cursor-pointer">
                            <div
                              onClick={() => {
                                setKlikProfile(true);
                                setMyPemainProfile(item);
                              }}
                              className="font-bold text-[14px] laptop:text-[16px]"
                            >
                              {item.nama}
                            </div>
                          </div>
                        </div>
                        <div className="w-[20%] text-center">
                          <div className="">
                            <div
                              className={``}
                              onClick={() => {
                                setKlikProfile(true);
                                setMyPemainProfile(item);
                              }}
                            >
                              <FiArrowRight className="opacity-50" />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${
          klikProfile ? `top-0 opacity-100` : `-top-[150%] opacity-0`
        } bg-stone-500/80 fixed laptop:w-[100%] w-full h-screen z-50 ease-out duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%] laptop:mx-[20%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlikProfile(!klikProfile);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <TfiClose size={25} />
            </button>
          </div>
          <div className="mt-4 mx-4 h-screen">
            <p className="font-bold text-xl bg-stone-100 p-2 text-center">
              {myPemainProfile?.jabatan.toUpperCase()} ID
            </p>
            <div className="">
              <div className="flex justify-center my-2">
                <Link href={myPemainProfile?.foto || "/user.jpg"}>
                  <ImageEvent
                    src={myPemainProfile?.keyFoto || "/user.jpg"}
                    alt="gambar"
                    width={200}
                    height={200}
                    myClass=""
                  />
                </Link>
              </div>
              <div className="flex justify-around items-center border-y py-2">
                <div className="text-md font-bold">{myPemainProfile?.nama}</div>
              </div>
              <div className="my-4 text-[13px] grid grid-cols-2 gap-2">
                <div className="mb-2">
                  <div className="text-stone-400">Nationality</div>
                  <div className="flex items-center">
                    <Image
                      src={`/indo.png`}
                      alt="logo"
                      width={20}
                      height={20}
                    />
                    <p className="ml-2">Indonesia</p>
                  </div>
                </div>
                <div className="mb-2">
                  <div className="text-stone-400">Jabatan</div>
                  <div className="">
                    <p className="">{myPemainProfile?.jabatan}</p>
                  </div>
                </div>
                <div className="mb-2">
                  <div className="text-stone-400">Place of Birth</div>
                  <div className="">
                    <p className="">{myPemainProfile?.tempatLahir}</p>
                  </div>
                </div>
                <div className="mb-2">
                  <div className="text-stone-400">Date of Birth</div>
                  <div className="">
                    <p className="">{myPemainProfile?.tanggalLahir}</p>
                  </div>
                </div>
                <div className="mb-2">
                  <div className="text-stone-400">Match Length</div>
                  <div className="">
                    <p className="">{jmlPrt}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamIdPage;
