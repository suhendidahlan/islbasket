"use client";
import React, { useEffect, useState } from "react";
import {
  bobol,
  fouls,
  matchRef,
  pemain,
  pertandingan,
  poin,
  redCard,
  referee,
  scorer,
  yellowCard,
} from "@prisma/client";
import { IoIosArrowDropright, IoIosFootball } from "react-icons/io";
import { TbCardsFilled } from "react-icons/tb";
import Image from "next/image";
import { MdOutlineSports } from "react-icons/md";
import Link from "next/link";
import { useFormState } from "react-dom";
import { updateData } from "@/components/dashboard/matches/result/actions";
import { SubmitButton } from "@/components/dashboard/matches/game/button";
import { useRouter, useSearchParams } from "next/navigation";
import { IoAddCircleOutline } from "react-icons/io5";
import { TiDelete } from "react-icons/ti";
import { HiArrowLongRight } from "react-icons/hi2";
import { TfiClose } from "react-icons/tfi";
import { TbScoreboard } from "react-icons/tb";
import { IoIosArrowDropleft } from "react-icons/io";
import { ImagePemainLineUp } from "@/components/registration/pemain/imagePemain";
import { ImageEventUnOp } from "@/components/pageComponent/image/event";

const ListTeamPage = () => {
  const params = useSearchParams();
  const idMatch = params.get("idMatch");
  const router = useRouter();
  const [session, setSession] = useState<any>();
  const [match, setMatch] = useState<pertandingan>();
  const [allMatches, setAllMatches] = useState<pertandingan[]>([]);
  const [lineUpA, setLineUpA] = useState<pemain[]>([]);
  const [lineUpB, setLineUpB] = useState<pemain[]>([]);
  const [scoreA, setScoreA] = useState<scorer[]>([]);
  const [scoreB, setScoreB] = useState<scorer[]>([]);
  const [yellowA, setYellowA] = useState<yellowCard[]>([]);
  const [yellowB, setYellowB] = useState<yellowCard[]>([]);
  const [redA, setRedA] = useState<redCard[]>([]);
  const [redB, setRedB] = useState<redCard[]>([]);
  const [foulA, setFoulA] = useState<fouls[]>([]);
  const [foulB, setFoulB] = useState<fouls[]>([]);
  const [golTimA, setGolTimA] = useState<scorer[]>([]);
  const [golTimB, setGolTimB] = useState<scorer[]>([]);
  const [bobolTimA, setBobolTimA] = useState<bobol[]>([]);
  const [bobolTimB, setBobolTimB] = useState<bobol[]>([]);
  const [foulTimA, setFoulTimA] = useState<fouls[]>([]);
  const [foulTimB, setFoulTimB] = useState<fouls[]>([]);
  const [yellowTimA, setYellowTimA] = useState<yellowCard[]>([]);
  const [yellowTimB, setYellowTimB] = useState<yellowCard[]>([]);
  const [redTimA, setRedTimA] = useState<redCard[]>([]);
  const [redTimB, setRedTimB] = useState<redCard[]>([]);
  const [allReferee, setAllReferee] = useState<referee[]>([]);
  const [matchRef, setMatchRef] = useState<matchRef[]>([]);
  const [poin, setPoin] = useState<poin[]>([]);

  const [loading, setLoading] = useState(false);

  const [state, formAction] = useFormState(
    updateData.bind(null, match?.id || ""),
    null,
  );

  const user = session?.user;
  const role = user ? user.role : "user";

  const [forSkorA, setForSkorA] = useState(0);
  const [forSkorB, setForSkorB] = useState(0);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setMatch(data.match);
        setAllMatches(data.allMatches);
        setLineUpA(data.lineUpA);
        setLineUpB(data.lineUpB);
        setScoreA(data.scoreA);
        setScoreB(data.scoreB);
        setYellowA(data.yellowA);
        setYellowB(data.yellowB);
        setRedA(data.redA);
        setRedB(data.redB);
        setFoulA(data.foulA);
        setFoulB(data.foulB);
        setGolTimA(data.golTimA);
        setGolTimB(data.golTimB);
        setBobolTimA(data.bobolTimA);
        setBobolTimB(data.bobolTimB);
        setFoulTimA(data.foulTimA);
        setFoulTimB(data.foulTimB);
        setYellowTimA(data.yellowTimA);
        setYellowTimB(data.yellowTimB);
        setRedTimA(data.redTimA);
        setRedTimB(data.redTimB);
        setAllReferee(data.allReferee);
        setMatchRef(data.matchRef);
        setPoin(data.poin);
        setIdMenit(0);
        setIdPemain("");
        setOption("");
        setSubmit("");
        setRes("");
        setIdPemainDel("");
        setOptionDel("");
        setSubmitDel("");
        setResDel("");
        setLoading(false);
        setForSkorA(data.scoreA.length);
        setForSkorB(data.scoreB.length);
        setIdTeamBack("");
        setIdTeamFront("");
        setButBackTeamA(false);
        setButNextTeamA(false);
        setButBackTeamB(false);
        setButNextTeamB(false);
      });
  };
  useEffect(() => {
    fetching(`/api/dashboard/pertandingan?id=${idMatch}`);
  }, [idMatch, state?.message]);

  //SET STATS
  const [idMenit, setIdMenit] = useState(0);
  const [idPemain, setIdPemain] = useState("");
  const [option, setOption] = useState("");
  const [submit, setSubmit] = useState("");
  const [res, setRes] = useState("");

  const [menitGame, setMenitGame] = useState(30);
  const [editMenit, setEditMenit] = useState(menitGame);
  const game = Array.from({ length: menitGame });
  const optionKill = [
    {
      id: 1,
      title: "S",
      killFor: "Score",
      bg: "bg-slate-200",
      text: "text-slate-800",
    },
    {
      id: 2,
      title: "O",
      killFor: "Own",
      bg: "bg-slate-200",
      text: "text-slate-800",
    },
    {
      id: 3,
      title: "F",
      killFor: "Foul",
      bg: "bg-slate-200",
      text: "text-slate-800",
    },
    {
      id: 4,
      title: "Y",
      killFor: "Yellow",
      bg: "bg-yellow-500",
      text: "text-white",
    },
    {
      id: 5,
      title: "R",
      killFor: "Red",
      bg: "bg-red-600",
      text: "text-white",
    },
  ];

  useEffect(() => {
    const fetchMatch = async (url: string) => {
      const file = {
        idKompetisi: match?.idKompetisi,
        idRegional: match?.idRegional,
        idNomorTanding: match?.idNomorTanding,
        idBabak: match?.idBabak,
        idPemain,
        menit: idMenit.toString(),
        option,
        idTeamA: match?.idTeamA,
        idTeamB: match?.idTeamB,
      };
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(file),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setRes(data.res);
        });
    };

    if (submit !== "") {
      fetchMatch(`/api/dashboard/pertandingan/setData?id=${match?.id}`);
    }
  }, [submit]);

  //DELETE
  const [idPemainDel, setIdPemainDel] = useState("");
  const [optionDel, setOptionDel] = useState("");
  const [submitDel, setSubmitDel] = useState("");
  const [resDel, setResDel] = useState("");
  useEffect(() => {
    const fetchDel = async (url: string) => {
      const file = {
        option: optionDel,
      };
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(file),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResDel(data.res);
        });
    };

    if (submitDel !== "") {
      fetchDel(`/api/dashboard/pertandingan/delData?idPemain=${idPemainDel}`);
    }
  }, [submitDel]);

  //

  useEffect(() => {
    if (res === "success" || resDel === "success") {
      fetching(`/api/dashboard/pertandingan?id=${idMatch}`);
    }
  }, [res, resDel]);

  // pilih referee
  const [klikRef, setKlikRef] = useState(false);
  const [catRef, setCatRef] = useState("");
  const [idRef, setIdRef] = useState("");
  useEffect(() => {
    const fetchRef = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ catRef, idRef }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setMatchRef(data.matchRef);
          setCatRef("");
          setIdRef("");
          setKlikRef(false);
        });
    };
    if (idRef !== "") {
      fetchRef(`/api/dashboard/pertandingan/setReferee?idMatch=${match?.id}`);
    }
  }, [idRef]);

  //poin
  const [poinA, setPoinA] = useState<poin[]>([]);
  const [poinB, setPoinB] = useState<poin[]>([]);
  useEffect(() => {
    const pA = poin.filter((pa) => pa.idTeam === match?.idTeamA);
    setPoinA(pA);
    const pB = poin.filter((pb) => pb.idTeam === match?.idTeamB);
    setPoinB(pB);
  }, [poin]);

  const [idPrtPoin, setIdPrtPoin] = useState("");
  const [idTeamPoin, setIdTeamPoin] = useState("");
  const [optionPoin, setOptionPoin] = useState("");
  const [resPoin, setResPoin] = useState("");

  useEffect(() => {
    const fetchPoin = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idPrtPoin, idTeamPoin, optionPoin }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResPoin(data.res);
          setPoin(data.poin);
          setIdPrtPoin("");
          setIdTeamPoin("");
          setOptionPoin("");
        });
    };
    if (idPrtPoin !== "") {
      fetchPoin(`/api/dashboard/pertandingan/setPoin`);
    }
  }, [idPrtPoin]);

  //backOrAdvance
  const [butBackTeamA, setButBackTeamA] = useState(false);
  const [butBackTeamB, setButBackTeamB] = useState(false);
  const [butNextTeamA, setButNextTeamA] = useState(false);
  const [butNextTeamB, setButNextTeamB] = useState(false);
  useEffect(() => {
    //
    const myPrtA = allMatches.filter(
      (dt) => dt.idTeamA === match?.idTeamA || dt.idTeamB === match?.idTeamA,
    );
    const thisPrtA = myPrtA.findIndex((dt) => dt.id === match?.id);
    const nextGameBA = thisPrtA - 1;
    const backPrtA = myPrtA[nextGameBA];
    const nextGameNA = thisPrtA + 1;
    const nextPrtA = myPrtA[nextGameNA];
    if (backPrtA) {
      setButBackTeamA(true);
    }
    if (nextPrtA) {
      setButNextTeamA(true);
    }
    //
    const myPrtB = allMatches.filter(
      (dt) => dt.idTeamA === match?.idTeamB || dt.idTeamB === match?.idTeamB,
    );
    const thisPrtB = myPrtB.findIndex((dt) => dt.id === match?.id);
    const nextGameBB = thisPrtB - 1;
    const backPrtB = myPrtB[nextGameBB];
    const nextGameNB = thisPrtB + 1;
    const nextPrtB = myPrtB[nextGameNB];
    if (backPrtB) {
      setButBackTeamB(true);
    }
    if (nextPrtB) {
      setButNextTeamB(true);
    }
  }, [match]);

  const [idTeamBack, setIdTeamBack] = useState("");
  const [idTeamFront, setIdTeamFront] = useState("");
  useEffect(() => {
    if (idTeamBack !== "") {
      const myPrt = allMatches.filter(
        (dt) => dt.idTeamA === idTeamBack || dt.idTeamB === idTeamBack,
      );
      const thisPrt = myPrt.findIndex((dt) => dt.id === match?.id);
      const nextGame = thisPrt - 1;
      const backPrt = myPrt[nextGame];
      if (backPrt) {
        router.push(`/matches/setUpResult?idMatch=${backPrt.id}`);
      }
    }
  }, [idTeamBack]);
  useEffect(() => {
    if (idTeamFront !== "") {
      const myPrt = allMatches.filter(
        (dt) => dt.idTeamA === idTeamFront || dt.idTeamB === idTeamFront,
      );
      const thisPrt = myPrt.findIndex((dt) => dt.id === match?.id);
      const nextGame = thisPrt + 1;
      const backPrt = myPrt[nextGame];
      if (backPrt) {
        router.push(`/matches/setUpResult?idMatch=${backPrt.id}`);
      }
    }
  }, [idTeamFront]);

  return (
    <div className="">
      <div className="bg-stone-100 p-2 flex justify-between items-center">
        <div className="flex mx-4 text-[20px] laptop:text-[26px]">
          <p className="mr-1">Matchday</p>
          <p className="font-bold">Result</p>
        </div>
        <Link
          href={`/matches/setUpResult/listGame?search=${match?.idRegional}`}
          className="bg-slate-700 text-white text-sm px-4 rounded-xl"
        >
          log out
        </Link>
      </div>
      <div className="flex">
        <div className="w-[30%]">
          <div className="bg-white rounded-xl my-2 p-2">
            <div className="font-bold p-1 border-b bg-stone-100 text-center flex justify-between items-center">
              <div
                className={`${butBackTeamA == false ? `hidden` : `cursor-pointer active:bg-blue-200`}`}
                onClick={() => setIdTeamBack(match?.idTeamA || "")}
              >
                <IoIosArrowDropleft size={30} className="opacity-50" />
              </div>
              <div className="">{match?.timA}</div>
              <div
                className={`${butNextTeamA == false ? `hidden` : `cursor-pointer active:bg-blue-200`}`}
                onClick={() => setIdTeamFront(match?.idTeamA || "")}
              >
                <IoIosArrowDropright size={30} className="opacity-50" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-1 gap-y-2">
              {lineUpA?.map((item: pemain) => {
                const yellow = yellowTimA.filter((y) => y.idPemain === item.id);
                const red = redTimA.filter((r) => r.idPemain === item.id);
                const goal = golTimA.filter((g) => g.idPemain === item.id);
                return (
                  <div className="flex items-center m-1 p-1" key={item.id}>
                    <div className="flex w-[70%] items-center w-full">
                      <div className="w-[40%]">
                        <ImageEventUnOp
                          src={item.keyFoto}
                          alt=""
                          width={100}
                          height={100}
                          myClass="rounded-md"
                        />
                      </div>
                      <div className="w-[60%] ml-2">
                        <div className="flex border-b items-center">
                          <p className="text-md font-bold w-[20%]">
                            {item.noPunggung}
                          </p>
                          <p className="text-[11px] w-[60%] leading-[11px]">
                            {item.nama}
                          </p>
                          <div className="w-[20%] text-[10px] flex text-center">
                            <div
                              className={`${yellow.length > 0 ? `w-1/2 bg-yellow-500 text-white` : `hidden`}`}
                            >
                              {yellow.length}
                            </div>
                            <div
                              className={`${red.length > 0 ? `w-1/2 bg-red-500 text-white` : `hidden`}`}
                            >
                              {red.length}
                            </div>
                          </div>
                        </div>
                        <div className="">
                          <div className="grid grid-cols-5 gap-1 my-1">
                            {optionKill.map((opt, x) => (
                              <div
                                className={`cursor-pointer p-1 text-xs rounded-md text-center ${opt.killFor === option && item.id === idPemain ? `bg-slate-700 text-white` : `${opt.bg} ${opt.text}`}`}
                                onClick={() => {
                                  setOption(opt.killFor);
                                  setIdPemain(item.id);
                                }}
                                key={x}
                              >
                                {opt.title}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="">
                          {idPemain !== "" &&
                          idMenit != 0 &&
                          option !== "" &&
                          idPemain === item.id ? (
                            <div
                              className="bg-slate-700 text-white text-xs cursor-pointer hover:bg-slate-600"
                              onClick={() => {
                                setSubmit("submit");
                                setLoading(true);
                              }}
                            >
                              {loading ? (
                                <div className="text-center">Sending...</div>
                              ) : (
                                <div className="flex justify-around items-center">
                                  Send
                                  <HiArrowLongRight
                                    size={20}
                                    className="opacity-60"
                                  />
                                </div>
                              )}
                            </div>
                          ) : (
                            <></>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="w-[40%]">
          <div className="">
            <div className="">
              <div className="p-2">
                <div className="">
                  <div className="text-[12px] text-center flex justify-around items-center">
                    <p className="">{match?.tanggal}</p>
                    <p className="font-bold">{match?.pukul}</p>
                    <p className="">{match?.venue}</p>
                    <p className="">{match?.nomorTanding}</p>
                    <p className="">{match?.babak}</p>
                  </div>
                  <div className="px-2">
                    <div className="flex items-center mb-2 py-1">
                      <div className="flex w-[100%] items-center bg-stone-100 p-2 rounded-md">
                        <div className="flex items-center w-[40%]">
                          <div className="w-[30%] flex justify-center">
                            <Image
                              src={match?.logoA || `/user.jpg`}
                              alt=""
                              width={100}
                              height={100}
                              className="w-[35px] laptop:w-[50px]"
                              unoptimized
                            />
                          </div>
                          <div className="w-[70%] text-end text-[13px] laptop:text-[18px] leading-[12px] px-2 text-center tracking-wide font-bold">
                            <Link href={`/teams/${match?.idTeamA}`}>
                              {match?.timA}
                            </Link>
                          </div>
                        </div>
                        <div className="w-[20%] text-center mx-2">
                          <div className="text-[18px] laptop:text-[22px] leading-[11px] px-2 pt-2 pb-1 bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% rounded-md text-white font-bold">
                            {scoreA.length} - {scoreB.length}
                          </div>
                          <div className="text-[11px] my-1">
                            <p>Full Time</p>
                            <p className="font-bold">
                              {match?.scoreA} - {match?.scoreB}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center w-[40%]">
                          <div className="w-[70%] text-start text-[13px] laptop:text-[18px] leading-[12px] px-2 text-center tracking-wide font-bold">
                            <Link href={`/teams/${match?.idTeamB}`}>
                              {match?.timB}
                            </Link>
                          </div>
                          <div className="w-[30%] flex justify-center">
                            <Image
                              src={match?.logoB || "/user.jpg"}
                              alt=""
                              width={100}
                              height={100}
                              className="w-[35px] laptop:w-[50px]"
                              unoptimized
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex my-1 py-1">
                      <div className="text-[11px] leading-[11px] w-[45%] laptop:grid laptop:grid-cols-2 laptop:gap-x-10">
                        {scoreA.map((data: scorer) => (
                          <div
                            className="flex items-center justify-between ml-4"
                            key={data.id}
                          >
                            <p className="font-bold">({data.menit})</p>
                            <p className="mx-1">{data.nama}</p>
                            <button
                              onClick={() => {
                                setIdPemainDel(data.id);
                                setOptionDel("Score");
                                setSubmitDel("submit");
                              }}
                            >
                              <TiDelete className="opacity-50" size={20} />
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="w-[10%] flex justify-center mx-6">
                        <IoIosFootball size={20} />
                      </div>
                      <div className="text-[11px] leading-[11px] w-[45%] text-end laptop:grid laptop:grid-cols-2 laptop:gap-x-10">
                        {scoreB.map((data: scorer) => (
                          <div
                            className="flex items-center justify-between mr-4"
                            key={data.id}
                          >
                            <p className="font-bold">({data.menit})</p>
                            <p className="mx-1">{data.nama}</p>
                            <button
                              onClick={() => {
                                setIdPemainDel(data.id);
                                setOptionDel("Score");
                                setSubmitDel("submit");
                              }}
                            >
                              <TiDelete className="opacity-50" size={20} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex my-1 py-1 bg-yellow-200">
                      <div className="text-[11px] leading-[11px] w-[45%] laptop:grid laptop:grid-cols-2 laptop:gap-x-10">
                        {yellowA.map((data: yellowCard) => (
                          <div
                            className="flex items-center justify-between ml-4"
                            key={data.id}
                          >
                            <p className="font-bold">({data.menit})</p>
                            <p className="mx-1">{data.nama}</p>
                            <button
                              onClick={() => {
                                setIdPemainDel(data.id);
                                setOptionDel("Yellow");
                                setSubmitDel("submit");
                              }}
                            >
                              <TiDelete className="opacity-50" size={20} />
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="w-[10%] flex justify-center mx-6 text-yellow-500">
                        <TbCardsFilled size={20} />
                      </div>
                      <div className="text-[11px] leading-[11px] w-[45%] text-end laptop:grid laptop:grid-cols-2 laptop:gap-x-10">
                        {yellowB.map((data: yellowCard) => (
                          <div
                            className="flex items-center justify-between mr-4"
                            key={data.id}
                          >
                            <p className="font-bold">({data.menit})</p>
                            <p className="mx-1">{data.nama}</p>
                            <button
                              onClick={() => {
                                setIdPemainDel(data.id);
                                setOptionDel("Yellow");
                                setSubmitDel("submit");
                              }}
                            >
                              <TiDelete className="opacity-50" size={20} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex my-1 py-1 bg-red-200">
                      <div className="text-[11px] leading-[11px] w-[45%] laptop:grid laptop:grid-cols-2 laptop:gap-x-10">
                        {redA.map((data: redCard) => (
                          <div
                            className="flex items-center justify-between ml-4"
                            key={data.id}
                          >
                            <p className="font-bold">({data.menit})</p>
                            <p className="mx-1">{data.nama}</p>
                            <button
                              onClick={() => {
                                setIdPemainDel(data.id);
                                setOptionDel("Red");
                                setSubmitDel("submit");
                              }}
                            >
                              <TiDelete className="opacity-50" size={20} />
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="w-[10%] flex justify-center mx-6 text-red-600">
                        <TbCardsFilled size={20} />
                      </div>
                      <div className="text-[11px] leading-[11px] w-[45%] text-end laptop:grid laptop:grid-cols-2 laptop:gap-x-10">
                        {redB.map((data: redCard) => (
                          <div
                            className="flex items-center justify-between mr-4"
                            key={data.id}
                          >
                            <p className="font-bold">({data.menit})</p>
                            <p className="mx-1">{data.nama}</p>
                            <button
                              onClick={() => {
                                setIdPemainDel(data.id);
                                setOptionDel("Red");
                                setSubmitDel("submit");
                              }}
                            >
                              <TiDelete className="opacity-50" size={20} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex my-1 py-1">
                      <div className="text-[11px] leading-[11px] w-[45%] laptop:grid laptop:grid-cols-2 laptop:gap-x-10">
                        {foulTimA.map((data: fouls) => (
                          <div
                            className="flex items-center justify-between ml-4"
                            key={data.id}
                          >
                            <p className="font-bold">({data.menit})</p>
                            <p className="mx-1">{data.nama}</p>
                            <button
                              onClick={() => {
                                setIdPemainDel(data.id);
                                setOptionDel("Foul");
                                setSubmitDel("submit");
                              }}
                            >
                              <TiDelete className="opacity-50" size={20} />
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="w-[10%] flex justify-center mx-6 text-slate-600">
                        <MdOutlineSports size={20} />
                      </div>
                      <div className="text-[11px] leading-[11px] w-[45%] text-end laptop:grid laptop:grid-cols-2 laptop:gap-x-10">
                        {foulTimB.map((data: fouls) => (
                          <div
                            className="flex items-center justify-between mr-4"
                            key={data.id}
                          >
                            <p className="font-bold">({data.menit})</p>
                            <p className="mx-1">{data.nama}</p>
                            <button
                              onClick={() => {
                                setIdPemainDel(data.id);
                                setOptionDel("Foul");
                                setSubmitDel("submit");
                              }}
                            >
                              <TiDelete className="opacity-50" size={20} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex my-1 py-1">
                      <div className="text-[11px] w-[45%]">
                        <div className="flex items-center justify-around p-2 rounded-xl">
                          <p className="flex items-center p-3 text-sm">
                            Points:
                          </p>
                          <p
                            className={`${poinA.length == 0 ? `hidden` : `active:bg-blue-200 flex items-center font-bold p-3 rounded-lg cursor-pointer`}`}
                            onClick={() => {
                              setIdPrtPoin(match?.id || "");
                              setIdTeamPoin(match?.idTeamA || "");
                              setOptionPoin("kurang");
                            }}
                          >
                            {idTeamPoin === match?.idTeamA &&
                            optionPoin === "kurang"
                              ? `del..`
                              : `-`}
                          </p>
                          <input
                            type="text"
                            readOnly
                            value={poinA.length}
                            className="w-1/4 text-center bg-stone-100 p-2 rounded-md font-bold"
                          />
                          <p
                            className="active:bg-blue-200 flex items-center font-bold p-3 rounded-lg cursor-pointer"
                            onClick={() => {
                              setIdPrtPoin(match?.id || "");
                              setIdTeamPoin(match?.idTeamA || "");
                              setOptionPoin("tambah");
                            }}
                          >
                            {idTeamPoin === match?.idTeamA &&
                            optionPoin === "tambah"
                              ? `add..`
                              : `+`}
                          </p>
                        </div>
                      </div>
                      <div className="w-[10%] flex justify-center mx-6 text-slate-600">
                        <TbScoreboard size={20} />
                      </div>
                      <div className="text-[11px] w-[45%]">
                        <div className="flex items-center justify-around p-2 rounded-xl">
                          <p className="flex items-center p-3 text-sm">
                            Points:
                          </p>
                          <p
                            className={`${poinB.length == 0 ? `hidden` : `active:bg-blue-200 flex items-center font-bold p-3 rounded-lg cursor-pointer`}`}
                            onClick={() => {
                              setIdPrtPoin(match?.id || "");
                              setIdTeamPoin(match?.idTeamB || "");
                              setOptionPoin("kurang");
                            }}
                          >
                            {idTeamPoin === match?.idTeamB &&
                            optionPoin === "kurang"
                              ? `del..`
                              : `-`}
                          </p>
                          <input
                            type="text"
                            readOnly
                            value={poinB.length}
                            className="w-1/4 text-center bg-stone-100 p-2 rounded-md font-bold"
                          />
                          <p
                            className="active:bg-blue-200 flex items-center font-bold p-3 rounded-lg cursor-pointer"
                            onClick={() => {
                              setIdPrtPoin(match?.id || "");
                              setIdTeamPoin(match?.idTeamB || "");
                              setOptionPoin("tambah");
                            }}
                          >
                            {idTeamPoin === match?.idTeamB &&
                            optionPoin === "tambah"
                              ? `add..`
                              : `+`}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-10 gap-1 my-5">
                  {game.map((dy, x) => (
                    <div
                      className={`p-1 text-sm cursor-pointer rounded-md text-center hover:bg-slate-100 ${x + 1 == idMenit ? `bg-slate-700 text-white` : `bg-slate-200`}`}
                      onClick={() => setIdMenit(x + 1)}
                      key={x}
                    >
                      {x + 1}
                    </div>
                  ))}
                </div>
                <div className="text-center flex justify-center items-center text-sm">
                  <p className="mx-2">Durasi Game :</p>
                  <input
                    type="number"
                    onChange={(e) => setEditMenit(parseInt(e.target.value))}
                    value={editMenit}
                    className="bg-stone-100 p-2 w-[300px] rounded-md mx-2"
                  />
                  <button
                    onClick={() => setMenitGame(editMenit)}
                    className="mx-2 bg-blue-500 p-1 text-white"
                  >
                    Edit
                  </button>
                </div>
                <div className="my-2">
                  <div className="flex justify-between items-center">
                    <p className="text-center p-2 text-xl font-bold">Referee</p>
                    <div
                      className="flex items-center cursor-pointer hover:opacity-60"
                      onClick={() => setKlikRef(true)}
                    >
                      <p>Pilih</p>
                      <HiArrowLongRight size={20} className="opacity-60" />
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-1 my-2">
                    {matchRef.map((mr) => (
                      <div className="mx-1 text-center" key={mr.id}>
                        <ImageEventUnOp
                          src={mr.foto}
                          alt="ref"
                          width={80}
                          height={80}
                          myClass="w-[80px]"
                        />
                        <div className="text-xs font-bold">{mr.nama}</div>
                        <div className="text-xs">{mr.jabatan}</div>
                        <button
                          className="bg-slate-700 p-1 text-xs text-white"
                          onClick={() => {
                            setIdRef(mr.id);
                            setCatRef("del");
                          }}
                        >
                          del
                        </button>
                      </div>
                    ))}
                    {matchRef.length == 0 && (
                      <div className="my-4 text-sm italic">
                        Belum Pilih Referee
                      </div>
                    )}
                  </div>
                </div>
                <div className="">
                  <div className="bg-white rounded-xl my-2">
                    <form action={formAction}>
                      <div className="p-2">
                        <div className="text-center font-bold text-xl my-2">
                          Stats Update
                        </div>
                        <div className="flex border-b my-1 py-1">
                          <div className="text-xs w-[40%] font-bold flex justify-center">
                            <input
                              type="text"
                              name="scoreA"
                              onChange={(e: any) => setForSkorA(e.target.value)}
                              value={forSkorA}
                              className="w-[100px] bg-stone-100 p-2 text-center rounded-md"
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {state?.error?.scoreA}
                              </p>
                            </div>
                          </div>
                          <div className="w-[20%] flex justify-center mx-6">
                            <div className="text-center text-xs">Score</div>
                          </div>
                          <div className="text-xs w-[40%] text-center font-bold flex justify-center">
                            <input
                              type="text"
                              name="scoreB"
                              onChange={(e: any) => setForSkorB(e.target.value)}
                              value={forSkorB}
                              className="w-[100px] bg-stone-100 p-2 text-center rounded-md"
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {state?.error?.scoreB}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex border-b my-1 py-1">
                          <div className="text-xs w-[40%] text-center font-bold flex justify-center">
                            <input
                              type="number"
                              name="ballPossA"
                              defaultValue={match?.ballPossA}
                              className="w-[100px] bg-stone-100 p-2 text-center rounded-md"
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {state?.error?.ballPossA}
                              </p>
                            </div>
                          </div>
                          <div className="w-[20%] flex justify-center mx-6">
                            <div className="text-center text-xs">Ball Poss</div>
                          </div>
                          <div className="text-xs w-[40%] text-center font-bold flex justify-center">
                            <input
                              type="number"
                              name="ballPossB"
                              defaultValue={match?.ballPossB}
                              className="w-[100px] bg-stone-100 p-2 text-center rounded-md"
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {state?.error?.ballPossB}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex border-b my-1 py-1">
                          <div className="text-xs w-[40%] text-center font-bold flex justify-center">
                            <input
                              type="number"
                              name="shootA"
                              defaultValue={match?.shootA}
                              className="w-[100px] bg-stone-100 p-2 text-center rounded-md"
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {state?.error?.shootA}
                              </p>
                            </div>
                          </div>
                          <div className="w-[20%] flex justify-center mx-6">
                            <div className="text-center text-xs">Shoot</div>
                          </div>
                          <div className="text-xs w-[40%] text-center font-bold flex justify-center">
                            <input
                              type="number"
                              name="shootB"
                              defaultValue={match?.shootB}
                              className="w-[100px] bg-stone-100 p-2 text-center rounded-md"
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {state?.error?.shootB}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex border-b my-1 py-1">
                          <div className="text-xs w-[40%] text-center font-bold flex justify-center">
                            <input
                              type="number"
                              name="shootOnGoalA"
                              defaultValue={match?.shootOnGoalA}
                              className="w-[100px] bg-stone-100 p-2 text-center rounded-md"
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {state?.error?.shootOnGoalA}
                              </p>
                            </div>
                          </div>
                          <div className="w-[20%] flex justify-center mx-6">
                            <div className="text-center text-xs">
                              Shoot On Goal
                            </div>
                          </div>
                          <div className="text-xs w-[40%] text-center font-bold flex justify-center">
                            <input
                              type="number"
                              name="shootOnGoalB"
                              defaultValue={match?.shootOnGoalB}
                              className="w-[100px] bg-stone-100 p-2 text-center rounded-md"
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {state?.error?.shootOnGoalB}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-xs text-center">
                        <p className="font-bold my-2">Catatan :</p>
                        <input
                          type="text"
                          name="catatan"
                          defaultValue={match?.catatan}
                          className="bg-stone-100 p-2 text-center rounded-md w-full italic"
                        />
                        <div aria-live="polite" aria-atomic="true">
                          <p className="text-sm text-red-500 mt-2">
                            {state?.error?.catatan}
                          </p>
                        </div>
                      </div>
                      <div className="mb-4 pt-4">
                        <SubmitButton label="update" />
                      </div>
                    </form>
                  </div>
                </div>
                <div className="bg-stone-100 rounded-xl my-2 mx-2">
                  <div className="px-2 py-6">
                    <div className="text-center font-bold text-xl my-2">
                      Match Stats
                    </div>
                    <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                      <div className="w-[40%] text-center font-bold">
                        <p>{scoreA.length}</p>
                      </div>
                      <div className="w-[20%] flex justify-center mx-6">
                        <div className="text-center">Goals</div>
                      </div>
                      <div className="w-[40%] text-center font-bold">
                        <p>{scoreB.length}</p>
                      </div>
                    </div>
                    <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                      <div className="w-[40%] text-center font-bold">
                        <p>{match?.shootA}</p>
                      </div>
                      <div className="w-[20%] flex justify-center mx-6">
                        <div className="text-center">Shoots</div>
                      </div>
                      <div className="w-[40%] text-center font-bold">
                        <p>{match?.shootB}</p>
                      </div>
                    </div>
                    <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                      <div className="w-[40%] text-center font-bold">
                        <p>{match?.shootOnGoalA}</p>
                      </div>
                      <div className="w-[20%] flex justify-center mx-6">
                        <div className="text-center">Shoots On Goal</div>
                      </div>
                      <div className="w-[40%] text-center font-bold">
                        <p>{match?.shootOnGoalB}</p>
                      </div>
                    </div>
                    <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                      <div className="w-[40%] text-center font-bold">
                        <p>{match?.ballPossA} %</p>
                      </div>
                      <div className="w-[20%] flex justify-center mx-6">
                        <div className="text-center">Ball Poss</div>
                      </div>
                      <div className="w-[40%] text-center font-bold">
                        <p>{match?.ballPossB} %</p>
                      </div>
                    </div>
                    <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                      <div className="w-[40%] text-center font-bold">
                        <p>{foulA.length}</p>
                      </div>
                      <div className="w-[20%] flex justify-center mx-6">
                        <div className="text-center">Fouls</div>
                      </div>
                      <div className="w-[40%] text-center font-bold">
                        <p>{foulB.length}</p>
                      </div>
                    </div>
                    <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                      <div className="w-[40%] text-center font-bold">
                        <p>{yellowA.length}</p>
                      </div>
                      <div className="w-[20%] flex justify-center mx-6">
                        <div className="text-center">Yellow Card</div>
                      </div>
                      <div className="w-[40%] text-center font-bold">
                        <p>{yellowB.length}</p>
                      </div>
                    </div>
                    <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                      <div className="w-[40%] text-center font-bold">
                        <p>{redA.length}</p>
                      </div>
                      <div className="w-[20%] flex justify-center mx-6">
                        <div className="text-center">Red Card</div>
                      </div>
                      <div className="w-[40%] text-center font-bold">
                        <p>{redB.length}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-xl my-2 border mx-2">
                  <div className="px-2 py-6">
                    <div className="text-center font-bold text-xl my-2">
                      Team Stats
                    </div>
                    <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                      <div className="w-[40%] text-center font-bold">
                        <p>{golTimA.length}</p>
                      </div>
                      <div className="w-[20%] flex justify-center mx-6">
                        <div className="text-center">Goals</div>
                      </div>
                      <div className="w-[40%] text-center font-bold">
                        <p>{golTimB.length}</p>
                      </div>
                    </div>
                    <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                      <div className="w-[40%] text-center font-bold">
                        <p>{bobolTimA.length}</p>
                      </div>
                      <div className="w-[20%] flex justify-center mx-6">
                        <div className="text-center">Kebobolan</div>
                      </div>
                      <div className="w-[40%] text-center font-bold">
                        <p>{bobolTimB.length}</p>
                      </div>
                    </div>
                    <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                      <div className="w-[40%] text-center font-bold">
                        <p>{foulTimA.length}</p>
                      </div>
                      <div className="w-[20%] flex justify-center mx-6">
                        <div className="text-center">Fouls Team</div>
                      </div>
                      <div className="w-[40%] text-center font-bold">
                        <p>{foulTimB.length}</p>
                      </div>
                    </div>
                    <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                      <div className="w-[40%] text-center font-bold">
                        <p>{yellowTimA.length}</p>
                      </div>
                      <div className="w-[20%] flex justify-center mx-6">
                        <div className="text-center">Yellow Cards</div>
                      </div>
                      <div className="w-[40%] text-center font-bold">
                        <p>{yellowTimB.length}</p>
                      </div>
                    </div>
                    <div className="flex border-b my-1 py-1 text-xs laptop:text-[14px]">
                      <div className="w-[40%] text-center font-bold">
                        <p>{redTimA.length}</p>
                      </div>
                      <div className="w-[20%] flex justify-center mx-6">
                        <div className="text-center">Red Cards</div>
                      </div>
                      <div className="w-[40%] text-center font-bold">
                        <p>{redTimB.length}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-[30%]">
          <div className="bg-white rounded-xl my-2 p-2">
            <div className="font-bold p-1 border-b bg-stone-100 text-center flex justify-between items-center">
              <div
                className={`${butBackTeamB == false ? `hidden` : `cursor-pointer active:bg-blue-200`}`}
                onClick={() => setIdTeamBack(match?.idTeamB || "")}
              >
                <IoIosArrowDropleft size={30} className="opacity-50" />
              </div>
              <div className="">{match?.timB}</div>
              <div
                className={`${butNextTeamB == false ? `hidden` : `cursor-pointer active:bg-blue-200`}`}
                onClick={() => setIdTeamFront(match?.idTeamB || "")}
              >
                <IoIosArrowDropright size={30} className="opacity-50" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-1 gap-y-2">
              {lineUpB?.map((item: pemain) => {
                const yellow = yellowTimB.filter((y) => y.idPemain === item.id);
                const red = redTimB.filter((r) => r.idPemain === item.id);
                const goal = golTimB.filter((g) => g.idPemain === item.id);
                return (
                  <div className="flex items-center m-1 p-1" key={item.id}>
                    <div className="flex w-[70%] items-center w-full">
                      <div className="w-[40%]">
                        <ImageEventUnOp
                          src={item.keyFoto}
                          alt=""
                          width={100}
                          height={100}
                          myClass="rounded-md"
                        />
                      </div>
                      <div className="w-[60%] ml-2">
                        <div className="flex border-b items-center">
                          <p className="text-md font-bold w-[20%]">
                            {item.noPunggung}
                          </p>
                          <p className="text-[11px] w-[60%] leading-[11px]">
                            {item.nama}
                          </p>
                          <div className="w-[20%] text-[10px] flex text-center">
                            <div
                              className={`${yellow.length > 0 ? `w-1/2 bg-yellow-500 text-white` : `hidden`}`}
                            >
                              {yellow.length}
                            </div>
                            <div
                              className={`${red.length > 0 ? `w-1/2 bg-red-500 text-white` : `hidden`}`}
                            >
                              {red.length}
                            </div>
                          </div>
                        </div>
                        <div className="">
                          <div className="grid grid-cols-5 gap-1 my-1">
                            {optionKill.map((opt, x) => (
                              <div
                                className={`cursor-pointer p-1 text-xs rounded-md text-center ${opt.killFor === option && item.id === idPemain ? `bg-slate-700 text-white` : `${opt.bg} ${opt.text}`}`}
                                onClick={() => {
                                  setOption(opt.killFor);
                                  setIdPemain(item.id);
                                }}
                                key={x}
                              >
                                {opt.title}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="">
                          {idPemain !== "" &&
                          idMenit != 0 &&
                          option !== "" &&
                          idPemain === item.id ? (
                            <div
                              className="bg-slate-700 text-white text-xs cursor-pointer hover:bg-slate-600"
                              onClick={() => {
                                setSubmit("submit");
                                setLoading(true);
                              }}
                            >
                              {loading ? (
                                <div className="text-center">Sending...</div>
                              ) : (
                                <div className="flex justify-around items-center">
                                  Send
                                  <HiArrowLongRight
                                    size={20}
                                    className="opacity-60"
                                  />
                                </div>
                              )}
                            </div>
                          ) : (
                            <></>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${
          klikRef ? `top-0 ease-out` : `-top-[100%] ease-out`
        } bg-stone-500/80 fixed w-screen h-screen z-50 duration-300 delay-300 overflow-y-scroll`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlikRef(!klikRef);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer active:bg-blue-200"
            >
              <TfiClose size={25} />
            </button>
          </div>
          <div className="mt-4 mx-4 h-screen">
            <p className="font-bold text-xl bg-stone-100 p-2 text-center">
              Referee List
            </p>
            <div className="grid grid-cols-10 gap-2">
              {allReferee.map((ref) => {
                return (
                  <div className="text-center my-2" key={ref.id}>
                    <ImageEventUnOp
                      src={ref.keyFoto}
                      alt="gambar"
                      width={200}
                      height={200}
                      myClass=""
                    />
                    <div className="font-bold">{ref.nama}</div>
                    <div className="text-[11px]">{ref.jabatan}</div>
                    <button
                      className="py-1 px-6 bg-slate-800 text-white text-[11px]"
                      onClick={() => {
                        setIdRef(ref.id);
                        setCatRef("add");
                      }}
                    >
                      Pilih
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="text-center text-sm italic my-10">
              <p>Pilih Referee Pertandingan.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListTeamPage;
