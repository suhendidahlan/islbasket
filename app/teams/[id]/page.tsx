"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/pageComponent/navbar/page";
import Image from "next/image";
import {
  fouls,
  pemain,
  pemainVote,
  redCard,
  scorer,
  team,
  yellowCard,
} from "@prisma/client";
import bgImage1 from "@/public/bgimage1.jpg";
import { FiArrowRight } from "react-icons/fi";
import { TfiClose } from "react-icons/tfi";
import { ImageEvent } from "@/components/pageComponent/image/event";

const TeamIdPage = ({ params }: { params: { id: string } }) => {
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [myTeam, setMyTeam] = useState<team>();
  const [pemain, setPemain] = useState<pemain[]>([]);
  const [scorer, setScorer] = useState<scorer[]>([]);
  const [foul, setFoul] = useState<fouls[]>([]);
  const [yellow, setYellow] = useState<yellowCard[]>([]);
  const [red, setRed] = useState<redCard[]>([]);
  const [allVotes, setAllVotes] = useState<pemainVote[]>([]);

  const [category, setCategory] = useState<pemain[]>([]);

  const [voteIsActive, setVoteIsActive] = useState<boolean>(false);
  const [idPemainVote, setIdPemainVote] = useState("");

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
        setMyTeam(data.myTeam);
        setPemain(data.pemain);
        setScorer(data.scorer);
        setFoul(data.foul);
        setYellow(data.yellow);
        setRed(data.red);
        setVoteIsActive(data.voteIsActive);
        setIdPemainVote(data.idPemainVote);
        setAllVotes(data.allVotes);
      });
  };

  useEffect(() => {
    fetching(`/api/teams/id?search=${params.id}`);
  }, []);

  //vote
  const [klikVote, setKlikVote] = useState(false);
  const [submitEffect, setSubmitEffect] = useState(false);
  const [myPemain, setMyPemain] = useState<pemain>();
  const [idPemain, setIdPemain] = useState("");
  const [submitVote, setSubmitVote] = useState("");
  const [resVote, setResVote] = useState("");
  useEffect(() => {
    const fetchVote = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResVote(data.resVote);
          setIdPemainVote(data.idPemainVote);
          setIdPemain("");
          setSubmitVote("");
        });
    };
    if (submitVote !== "") {
      fetchVote(`/api/teams/vote?idPemain=${idPemain}&idUser=${user.id}`);
    }
  }, [submitVote]);

  useEffect(() => {
    if (resVote === "success") {
      setKlikVote(false);
      setResVote("");
      setSubmitEffect(false);
    }
  }, [resVote]);

  //profile pemain
  const [klikProfile, setKlikProfile] = useState(false);
  const [myPemainProfile, setMyPemainProfile] = useState<pemain>();
  const [jmlGol, setJmlGol] = useState(0);
  const [yelC, setYelC] = useState(0);
  const [redC, setRedC] = useState(0);
  const [jmlVote, setJmlVote] = useState(0);
  useEffect(() => {
    if (myPemainProfile) {
      const scr = scorer.filter((sc) => sc.idPemain === myPemainProfile.id);
      setJmlGol(scr.length);
      const ylc = yellow.filter((yl) => yl.idPemain === myPemainProfile.id);
      setYelC(ylc.length);
      const rd = yellow.filter((rds) => rds.idPemain === myPemainProfile.id);
      setRedC(rd.length);
      const vtt = allVotes.filter((vs) => vs.idPemain === myPemainProfile.id);
      setJmlVote(vtt.length);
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
                src={myTeam?.logo || "/user.jpg"}
                alt=""
                width={100}
                height={100}
                className="w-[60px]"
              />
              <div className="text-white font-bold mt-2 text-[18px]">
                {myTeam?.namaSekolah}
              </div>
              <div className="text-white text-[12px]">{myTeam?.namaTim}</div>
            </div>
          </div>
          <div className="flex justify-around items-center text-xs laptop:text-[14px] my-2 mx-4 bg-stone-100 rounded-xl py-2">
            <div className="mb-1 w-[50%] px-4">
              <div className="mb-1 laptop:mb-3">
                <p className="text-slate-500">Julukan :</p>
                <p className="font-bold">{myTeam?.julukan}</p>
              </div>
              <div className="mb-1 laptop:mb-3">
                <p className="text-slate-500">Category :</p>
                <p className="font-bold">{myTeam?.nomorTanding}</p>
              </div>
            </div>
            <div className="mb-1 w-[50%] px-4">
              <div className="mb-1 laptop:mb-3">
                <p className="text-slate-500">Supporters :</p>
                <p className="font-bold">{myTeam?.namaSuporter}</p>
              </div>
              <div className="mb-1 laptop:mb-3">
                <p className="text-slate-500">Achievement :</p>
                <p className="font-bold">{myTeam?.babak}</p>
              </div>
            </div>
          </div>
          <div className="text-xs mb-1 mx-4 text-center">
            <p className="text-slate-500">Address :</p>
            <p className="italic">{myTeam?.alamat}</p>
          </div>
          <div className="flex justify-around items-center my-2 mx-4 bg-stone-100 rounded-xl py-2">
            <div className="mb-1 text-center">
              <p className="text-slate-500 text-xs">Gol :</p>
              <p className="font-bold text-2xl">{scorer.length}</p>
            </div>
            <div className="text-xs mb-1 text-center">
              <p className="text-slate-500">Fouls :</p>
              <p className="font-bold">{foul.length}</p>
            </div>
            <div className="text-xs mb-1 text-center">
              <p className="text-slate-500">Y.Card :</p>
              <p className="font-bold bg-yellow-300 rounded-md">
                {yellow.length}
              </p>
            </div>
            <div className="text-xs mb-1 text-center">
              <p className="text-slate-500">R.Card :</p>
              <p className="font-bold bg-red-600 rounded-md text-white">
                {red.length}
              </p>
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
                        <div
                          className={`flex items-center my-2 w-[80%] cursor-pointer`}
                        >
                          {/* <Image
                            src={item.foto}
                            alt=""
                            width={100}
                            height={100}
                            className="w-[40px] laptop:w-[70px] rounded-md mb-1 active:bg-blue-200"
                            onClick={() => {
                              setKlikProfile(true);
                              setMyPemainProfile(item);
                            }}
                          /> */}
                          <div
                            onClick={() => {
                              setKlikProfile(true);
                              setMyPemainProfile(item);
                            }}
                            className=""
                          >
                            <ImageEvent
                              src={item.keyFoto}
                              alt=""
                              width={100}
                              height={100}
                              myClass="w-[40px] laptop:w-[70px] rounded-md mb-1 active:bg-blue-200"
                            />
                          </div>

                          <div className="ml-3">
                            <div
                              onClick={() => {
                                setKlikProfile(true);
                                setMyPemainProfile(item);
                              }}
                              className="font-bold text-[14px] laptop:text-[16px] active:bg-blue-200"
                            >
                              {item.nama}
                            </div>
                            <div className="flex text-[13px] laptop:text-[15px]">
                              <div className="font-bold text-stone-600">
                                {item.noPunggung}
                              </div>
                              <div className="ml-2 text-stone-400">
                                {item.posMain}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="w-[20%] text-center cursor-pointer">
                          {user ? (
                            <div className="">
                              {voteIsActive == true ? (
                                <div
                                  className={`${idPemainVote === item.id ? `bg-slate-600 text-white` : ``} font-bold border-[1px] border-stone-400 shadow-md rounded-md p-1 active:bg-blue-200`}
                                  onClick={() => {
                                    setKlikVote(true);
                                    setMyPemain(item);
                                  }}
                                >
                                  {idPemainVote === item.id ? `voted` : `vote`}
                                </div>
                              ) : (
                                <div
                                  className={``}
                                  onClick={() => {
                                    setKlikProfile(true);
                                    setMyPemainProfile(item);
                                  }}
                                >
                                  <FiArrowRight className="opacity-50" />
                                </div>
                              )}
                            </div>
                          ) : (
                            <div
                              className={``}
                              onClick={() => {
                                setKlikProfile(true);
                                setMyPemainProfile(item);
                              }}
                            >
                              <FiArrowRight className="opacity-50" />
                            </div>
                          )}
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
          klikVote ? `top-0 ease-out` : `-top-[150%] ease-out`
        } bg-stone-500/80 fixed w-full h-screen z-50 duration-300 delay-300 laptop:flex laptop:justify-center`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%] laptop:w-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlikVote(!klikVote);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer active:bg-blue-200"
            >
              <TfiClose size={25} />
            </button>
          </div>
          <div className="mt-4 mx-4 h-screen">
            <p className="font-bold text-xl bg-stone-100 p-2 text-center">
              Vote Player
            </p>
            <div className="">
              <div className="flex justify-center my-2">
                <Link href={myPemain?.foto || "/user.jpg"}>
                  {/* <Image
                    src={myPemain?.foto || "/user.jpg"}
                    alt="gambar"
                    width={200}
                    height={200}
                  /> */}
                  <ImageEvent
                    src={myPemain?.keyFoto || "/user.jpg"}
                    alt="/user.jpg"
                    width={200}
                    height={200}
                    myClass=""
                  />
                </Link>
              </div>
              <div className="my-2">
                <p className="text-center text-2xl font-bold">
                  {myPemain?.noPunggung}
                </p>
                <p className="text-center font-bold bg-stone-100 p-1">
                  {myPemain?.nama}
                </p>
                <p className="text-center text-sm mt-4">
                  {myPemain?.timSekolah} | {myPemain?.noTanding} |{" "}
                  {myPemain?.posMain}
                </p>
              </div>
              <div className="text-center my-10">
                {myPemain?.id === idPemainVote ? (
                  <div className="text-green-600 text-2xl font-bold underline">
                    You have Voted !
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setIdPemain(myPemain?.id || "");
                      setSubmitVote("submit");
                      setSubmitEffect(true);
                    }}
                    className={`${submitEffect == true ? `bg-slate-400` : `bg-slate-800`} shadow-md text-white px-16 font-bold py-2 rounded-xl`}
                  >
                    {submitEffect == true ? `VOTING...` : `VOTE`}
                  </button>
                )}
              </div>
            </div>
            <div className="text-center text-sm italic">
              <p>This vote for Most Favorite Player of Event.</p>
              <p>Thanks for your participation.</p>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${
          klikProfile ? `top-0 ease-out` : `-top-[150%] ease-out`
        } bg-stone-500/80 fixed w-full h-screen z-50 duration-300 delay-300 laptop:flex laptop:justify-center`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%] laptop:w-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlikProfile(!klikProfile);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer active:bg-blue-200"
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
                  {/* <Image
                    src={myPemainProfile?.foto || "/user.jpg"}
                    alt="gambar"
                    width={200}
                    height={200}
                  /> */}
                  <ImageEvent
                    src={myPemainProfile?.keyFoto || "/user.jpg"}
                    alt="/user.jpg"
                    width={200}
                    height={200}
                    myClass=""
                  />
                </Link>
              </div>
              <div className="flex justify-around items-center border-y py-2">
                <div className="font-bold text-2xl">
                  {myPemainProfile?.noPunggung}
                </div>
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
                  <div className="text-stone-400">Team</div>
                  <div className="">
                    <p className="">{myPemainProfile?.timSekolah}</p>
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
                  <div className="text-stone-400">Category</div>
                  <div className="">
                    <p className="">{myPemainProfile?.noTanding}</p>
                  </div>
                </div>
                <div className="mb-2">
                  <div className="text-stone-400">Position</div>
                  <div className="">
                    <p className="">{myPemainProfile?.posMain}</p>
                  </div>
                </div>
              </div>
              <div className="flex justify-around items-center my-2 bg-stone-100 py-2">
                <div className="mb-1 text-center">
                  <p className="text-slate-500 text-xs">Goals :</p>
                  <p className="font-bold text-2xl">{jmlGol}</p>
                </div>
                <div className="text-xs mb-1 text-center">
                  <p className="text-slate-500">Votes :</p>
                  <p className="font-bold">{jmlVote}</p>
                </div>
                <div className="text-xs mb-1 text-center">
                  <p className="text-slate-500">Yellow Card :</p>
                  <p className="font-bold bg-yellow-300">{yelC}</p>
                </div>
                <div className="text-xs mb-1 text-center">
                  <p className="text-slate-500">Red Card :</p>
                  <p className="font-bold bg-red-600 text-white">{redC}</p>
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
