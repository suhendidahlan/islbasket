"use client";
import React, { useEffect, useState } from "react";
import { bookingRegis, nomorTanding, team } from "@prisma/client";
import { useSearchParams } from "next/navigation";
import { DeleteButtonBookingRegis } from "@/components/registration/booking/button";
import Image from "next/image";
import { IoMdClose } from "react-icons/io";

const ListTeamPage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [noTan, setNoTan] = useState<nomorTanding[]>([]);
  const [team, setTeam] = useState<team[]>([]);
  const [regis, setRegis] = useState<bookingRegis[]>([]);
  const [regisNon, setRegisNon] = useState<bookingRegis[]>([]);
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setNoTan(data.noTan);
          setTeam(data.team);
          setRegis(data.regis);
          setRegisNon(data.regisNon);
        });
    };
    fetching(`/api/dashboard/bookingRegis?search=${search}`);
  }, []);
  const [verif, setVerif] = useState(false);
  const [teamVerif, setTeamVerif] = useState<bookingRegis[]>([]);
  const [myIdTim, setMyIdTim] = useState("");
  const [myTeam, setMyTeam] = useState<team>();
  useEffect(() => {
    if (myIdTim !== "") {
      const myTim = team.filter((dt) => dt.id === myIdTim)[0];
      setMyTeam(myTim);
    }
  }, [myIdTim]);

  //non
  const [verifNon, setVerifNon] = useState(false);
  const [teamVerifNon, setTeamVerifNon] = useState<bookingRegis[]>([]);
  const [myTeamNon, setMyTeamNon] = useState<bookingRegis>();
  useEffect(() => {
    if (teamVerifNon.length > 0) {
      const myTimNon = teamVerifNon[0];
      setMyTeamNon(myTimNon);
    }
  }, [teamVerifNon]);

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-[18px] laptop:text-[22px] font-bold">
            TEAM LIST UNDANGAN
          </div>
        </div>
        <div className="m-2">
          {noTan.map((item) => {
            const listTeam = team.filter((tm) => tm.idNomorTanding === item.id);
            return (
              <div className="" key={item.id}>
                <div
                  className={`text-center font-bold p-2 mb-1 ${item.warna} ${item.textColor}`}
                >
                  {item.title}
                </div>
                <div className="flex bg-stone-100 text-[12px] items-center py-2 font-bold">
                  <div className="w-[5%] px-1 mx-1">No</div>
                  <div className="w-[5%]">Logo</div>
                  <div className="laptop:w-[20%] w-[40%] mx-1">Tim Sekolah</div>
                  <div className="laptop:w-[70%] w-[50%] flex">
                    <div className="laptop:w-1/4 w-[80%]">Nama</div>
                    <div className="hidden laptop:block laptop:w-1/4">
                      No Telp
                    </div>
                    <div className="hidden laptop:block laptop:w-1/4">
                      Jabatan
                    </div>
                    <div className="flex items-center justify-between laptop:w-1/4 w-[20%]">
                      Action
                    </div>
                  </div>
                </div>
                {listTeam.map((tim, no: any) => {
                  const register = regis.filter(
                    (dt) => dt.idTeamUndangan === tim.id,
                  );
                  return (
                    <div
                      className={`flex border-b text-[12px] items-center p-1 ${register.length > 0 ? `` : `hidden`}`}
                      key={tim.id}
                    >
                      <div className={`w-[5%] px-1 mx-1`}>{no + 1}</div>
                      <div className="w-[5%]">
                        <Image
                          src={tim.logo}
                          alt=""
                          width={100}
                          height={100}
                          className="rounded-t-md w-[35px]"
                        />
                      </div>
                      <div
                        className="laptop:w-[20%] w-[40%] mx-1"
                        onClick={() => {
                          setVerif(true);
                          setTeamVerif(register);
                          setMyIdTim(tim.id);
                        }}
                      >
                        {tim.namaSekolah}
                      </div>
                      <div
                        className="laptop:w-[70%] w-[50%]"
                        onClick={() => {
                          setVerif(true);
                          setTeamVerif(register);
                          setMyIdTim(tim.id);
                        }}
                      >
                        {register.map((reg) => {
                          return (
                            <div className="flex items-center" key={reg.id}>
                              <div className="laptop:w-1/4 w-[80%]">
                                {reg.nama}
                              </div>
                              <div className="hidden laptop:block laptop:w-1/4">
                                {reg.noTelp}
                              </div>
                              <div className="hidden laptop:block laptop:w-1/4">
                                {reg.jabatan}
                              </div>
                              <div className="cursor-pointer flex items-center justify-between laptop:w-1/4 w-[20%]">
                                <DeleteButtonBookingRegis id={reg.id} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      <div className="my-4">
        <div className="flex justify-between m-4">
          <div className="text-[18px] laptop:text-[22px] font-bold">
            NON UNDANGAN
          </div>
        </div>
        <div className="m-2">
          {noTan.map((item) => {
            const listTeam = regisNon.filter(
              (tm) => tm.idNomorTanding === item.id,
            );
            return (
              <div className="" key={item.id}>
                <div
                  className={`text-center font-bold p-2 mb-1 ${item.warna} ${item.textColor}`}
                >
                  {item.title}
                </div>
                <div className="flex bg-stone-100 text-[12px] items-center py-2 font-bold">
                  <div className="w-[10%] px-1 mx-1">No</div>
                  <div className="laptop:w-[20%] w-[40%] mx-1">Tim Sekolah</div>
                  <div className="laptop:w-[70%] w-[50%] flex">
                    <div className="laptop:w-1/4 w-[80%]">Nama</div>
                    <div className="hidden laptop:block laptop:w-1/4">
                      No Telp
                    </div>
                    <div className="hidden laptop:block laptop:w-1/4">
                      Jabatan
                    </div>
                    <div className="flex items-center justify-between laptop:w-1/4 w-[20%]">
                      Action
                    </div>
                  </div>
                </div>
                {listTeam.map((tim, no: any) => {
                  const register = regisNon.filter(
                    (dt) => dt.idTeamUndangan === tim.idTeamUndangan,
                  );
                  return (
                    <div
                      className="flex border-b text-[12px] items-center p-1"
                      key={tim.id}
                    >
                      <div className={`w-[10%] px-1 mx-1`}>{no + 1}</div>
                      <div
                        className="laptop:w-[20%] w-[40%] mx-1"
                        onClick={() => {
                          setVerifNon(true);
                          setTeamVerifNon(register);
                        }}
                      >
                        {tim.timSekolah}
                      </div>
                      <div
                        className="laptop:w-[70%] w-[50%]"
                        onClick={() => {
                          setVerifNon(true);
                          setTeamVerifNon(register);
                        }}
                      >
                        {register.map((reg) => {
                          return (
                            <div className="flex items-center" key={reg.id}>
                              <div className="laptop:w-1/4 w-[80%]">
                                {reg.nama}
                              </div>
                              <div className="hidden laptop:block laptop:w-1/4">
                                {reg.noTelp}
                              </div>
                              <div className="hidden laptop:block laptop:w-1/4">
                                {reg.jabatan}
                              </div>
                              <div className="cursor-pointer flex items-center justify-between laptop:w-1/4 w-[20%]">
                                <DeleteButtonBookingRegis id={reg.id} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      <div
        className={`${
          verif ? `top-0 ease-out` : `-top-[100%] ease-out`
        } bg-stone-500/80 fixed w-screen h-screen z-50 duration-300 delay-300 overflow-y-scroll`}
      >
        <div className="mt-16 bg-white p-4 rounded-xl h-[80%]">
          <div className="flex justify-between m-4">
            <button
              onClick={() => {
                setVerif(!verif);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="bg-stone-100 p-2 text-xl text-center my-3">
            Team Registration
          </div>
          <div className="my-5">
            <div className="flex justify-around items-center my-3">
              <Image
                src={myTeam?.logo || "/kosong.png"}
                alt=""
                width={30}
                height={30}
              />
              <div className="mx-2">{myTeam?.namaSekolah}</div>
              <div className="">({myTeam?.nomorTanding})</div>
            </div>
          </div>
          <div className="laptop:w-[70%] mx-4 text-sm">
            {teamVerif.map((dt) => {
              return (
                <div className="flex items-center py-2 border-b" key={dt.id}>
                  <div className="w-[40%] mx-1">{dt.nama}</div>
                  <div className="w-[40%] mx-1">{dt.noTelp}</div>
                  <div className="w-[20%] mx-1">{dt.jabatan}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div
        className={`${
          verifNon ? `top-0 ease-out` : `-top-[100%] ease-out`
        } bg-stone-500/80 fixed w-screen h-screen z-50 duration-300 delay-300 overflow-y-scroll`}
      >
        <div className="mt-16 bg-white p-4 rounded-xl h-[80%]">
          <div className="flex justify-between m-4">
            <button
              onClick={() => {
                setVerifNon(!verifNon);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="bg-stone-100 p-2 text-xl text-center my-3">
            Team Registration
          </div>
          <div className="my-5">
            <div className="flex justify-around items-center my-3">
              <div className="mx-2">{myTeamNon?.timSekolah}</div>
            </div>
          </div>
          <div className="laptop:w-[70%] mx-4 text-sm">
            {teamVerifNon.map((dt) => {
              return (
                <div className="flex items-center py-2 border-b" key={dt.id}>
                  <div className="w-[40%] mx-1">{dt.nama}</div>
                  <div className="w-[40%] mx-1">{dt.noTelp}</div>
                  <div className="w-[20%] mx-1">{dt.jabatan}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListTeamPage;
