"use client";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import {
  babakSup,
  kompetisiSup,
  kVote,
  nilaiSup,
  pemainSup,
} from "@prisma/client";
import { useFormState } from "react-dom";
import { storeDataKVote } from "@/components/supporter/vote/actions";
import { ArrowRight, Link } from "lucide-react";
import { SubmitButtonVotePublic } from "@/components/supporter/vote/button";
import { redirect, useRouter } from "next/navigation";

const CoorVotePage = () => {
  const searchParams = useRouter();
  const [session, setSession] = useState<any>();
  const [comp, setComp] = useState<kompetisiSup>();
  const [reg, setReg] = useState<babakSup>();
  const [teams, setTeams] = useState<nilaiSup[]>([]);
  const [vote, setVote] = useState<kVote>();
  const [pemain, setPemain] = useState<pemainSup>();
  const user = session?.user;
  const role = user?.role;
  const [state, formAction] = useFormState(storeDataKVote, null);
  const idUser = user?.id;

  const [voting, setVoting] = useState("");
  const [pilihan1, setPilihan1] = useState("");
  const [pilihan2, setPilihan2] = useState("");
  const [pilihan3, setPilihan3] = useState("");
  const [akses, setAkses] = useState(true);

  useEffect(() => {
    if (voting !== "") {
      if (vote) {
        setPilihan1(vote.idTeamA);
        setPilihan2(vote.idTeamB);
        setPilihan3(vote.idTeamC);
      }
    }
  }, [voting]);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setAkses(data.akses);
        setComp(data.comp);
        setReg(data.reg);
        setTeams(data.teams);
        setVote(data.vote);
        setPemain(data.pemain);
        setResDel("");
        setDel("");
      });
  };

  useEffect(() => {
    fetching(`/api/supporter/vote/kvote`);
  }, []);

  useEffect(() => {
    if (akses == false) {
      redirect("/notFound");
    }
  }, [akses]);

  useEffect(() => {
    if (state?.message === "success") {
      fetching(`/api/supporter/vote/kvote`);
      window.scrollTo(0, 0);
      setVoting("");
    }
  }, [state]);

  const [del, setDel] = useState("");
  const [resDel, setResDel] = useState("");
  useEffect(() => {
    const fetchDel = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResDel(data.res);
        });
    };
    if (del !== "") {
      fetchDel(
        `/api/supporter/vote/kvote/del?idVoter=${vote?.id}&pilihan=${del}`,
      );
    }
  }, [del]);

  useEffect(() => {
    fetching(`/api/supporter/vote/kvote`);
  }, [resDel]);

  return (
    <div className="">
      <Navbar data={session} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="mt-8 mx-4 font-bold">KOORDINATOR VOTE</div>
      {pemain && pemain.idBabak === reg?.id ? (
        <div className="">
          <div className="m-2 p-2 bg-stone-100 rounded-md text-sm laptop:w-[50%]">
            <div className="font-bold p-2">Name Tag</div>
            <div className="flex justify-between px-2">
              <p className="text-slate-600">Nama :</p>
              <p className="">{pemain?.nama}</p>
            </div>
            <div className="flex justify-between px-2">
              <p className="text-slate-600">Sekolah :</p>
              <p className="font-bold">{pemain?.sekolah}</p>
            </div>
            <div className="flex justify-between px-2">
              <p className="text-slate-600">Jabatan :</p>
              <p className="font-bold">{pemain?.jabatan}</p>
            </div>
          </div>
          <div className="m-2 p-2 bg-stone-100 rounded-md text-sm laptop:w-[50%]">
            <div className="font-bold p-2">VOTE FOR</div>
            <div className="flex justify-between px-2">
              <p className="text-slate-600 mb-4">ID Voter:</p>
              <p className="">{vote?.id}</p>
            </div>
            <div className="flex justify-between px-2 my-3">
              <p className="text-slate-600 w-[25%]">Pilihan 1 :</p>
              <div className="font-bold w-[65%]">
                <div className="">
                  {vote?.timA} ({vote?.sekolahA})
                </div>
              </div>
              <div className="w-[10%]">
                <div className="" onClick={() => setDel("delA")}>
                  Del
                </div>
              </div>
            </div>
            <div className="flex justify-between px-2 my-3">
              <p className="text-slate-600 w-[25%]">Pilihan 2 :</p>
              <div className="font-bold w-[65%]">
                <div className="">
                  {vote?.timB} ({vote?.sekolahB})
                </div>
              </div>
              <div className="w-[10%]">
                <div className="" onClick={() => setDel("delB")}>
                  Del
                </div>
              </div>
            </div>
            <div className="flex justify-between px-2 my-3">
              <p className="text-slate-600 w-[25%]">Pilihan 3 :</p>
              <div className="font-bold w-[65%]">
                <div className="">
                  {vote?.timC} ({vote?.sekolahC})
                </div>
              </div>
              <div className="w-[10%]">
                <div className="" onClick={() => setDel("delC")}>
                  Del
                </div>
              </div>
            </div>
          </div>
          <div className="my-10">
            <div className="m-4">
              <form action={formAction}>
                <input
                  type="text"
                  className="hidden"
                  name="idKompetisi"
                  defaultValue={comp?.id}
                />
                <input
                  type="text"
                  className="hidden"
                  name="idBabak"
                  defaultValue={reg?.id}
                />
                <input
                  type="text"
                  className="hidden"
                  name="idUser"
                  defaultValue={idUser}
                />
                <input
                  type="text"
                  className="hidden"
                  name="idVote"
                  defaultValue={vote?.id}
                />
                <input
                  type="text"
                  name="pilihan1"
                  value={pilihan1}
                  className="hidden"
                  readOnly
                />
                <input
                  type="text"
                  name="pilihan2"
                  value={pilihan2}
                  className="hidden"
                  readOnly
                />
                <input
                  type="text"
                  name="pilihan3"
                  value={pilihan3}
                  className="hidden"
                  readOnly
                />
                <div className="laptop:grid laptop:grid-cols-3 laptop:gap-4">
                  {teams.map((item: nilaiSup, no: number) => (
                    <div
                      className="my-10 bg-stone-100 rounded-md"
                      key={item.id}
                    >
                      <div className="" key={item.id}>
                        <iframe
                          className="my-2 rounded-lg w-full h-[200px] tablet:h-[430px] laptop:h-[360px]"
                          width="560"
                          height="290"
                          src={item.performYt || ""}
                          title="YouTube video player"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        ></iframe>
                      </div>
                      {voting === item.id ? (
                        <div className="p-2 text-center">
                          <div className="font-bold">{item.namaTim}</div>
                          <div className="">( {item.sekolah} )</div>
                          <div className="my-4">
                            <p className="text-xs text-slate-600 mb-2">
                              Silahkan pilih tim pilihan anda sebagai :
                            </p>
                            <div className="flex justify-center items-center">
                              <div
                                className={`${
                                  pilihan1 === item.id
                                    ? `bg-blue-200`
                                    : `bg-stone-200`
                                } p-2 rounded-md text-sm mx-2`}
                                onClick={() => {
                                  setPilihan1(item.id);
                                }}
                              >
                                Pilihan 1
                              </div>
                              <div
                                className={`${
                                  pilihan2 === item.id
                                    ? `bg-blue-200`
                                    : `bg-stone-200`
                                } p-2 rounded-md text-sm mx-2`}
                                onClick={() => {
                                  setPilihan2(item.id);
                                }}
                              >
                                Pilihan 2
                              </div>
                              <div
                                className={`${
                                  pilihan3 === item.id
                                    ? `bg-blue-200`
                                    : `bg-stone-200`
                                } p-2 rounded-md text-sm mx-2`}
                                onClick={() => {
                                  setPilihan3(item.id);
                                }}
                              >
                                Pilihan 3
                              </div>
                            </div>
                          </div>
                          <p className="text-xs text-slate-600">
                            Silahkan klik save untuk vote tim suporter pilihan
                            anda.
                          </p>
                          <div className="mb-4 pt-4">
                            <SubmitButtonVotePublic label="upload" />
                          </div>
                          <div
                            className="my-3 p-2 text-center"
                            onClick={() => setVoting("")}
                          >
                            Close
                          </div>
                        </div>
                      ) : (
                        <div className="flex justify-between items-center p-2">
                          <div className="w-[70%]">{item.namaTim}</div>
                          <div className="flex items-center justify-between w-[30%] bg-green-100 rounded-md p-1">
                            <button
                              onClick={() => {
                                setVoting(item.id);
                              }}
                            >
                              Vote
                            </button>
                            <ArrowRight className="opacity-50" size={20} />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </form>
            </div>
          </div>
        </div>
      ) : (
        <div className="">
          <div className="m-2 p-2 bg-stone-100 rounded-md text-sm laptop:w-[50%]">
            <p className="text-center">
              Vote ini hanya dilakukan oleh Koordinator Suporter yang terdaftar.
              Silahkan hubungi panitia untuk bisa mengakses halaman ini.
            </p>
          </div>
          <p className="text-center text-xs text-slate-600 italic">
            Klik kembali ke Home Page.
          </p>
          <div className="flex justify-center mt-4 mb-10">
            <Link href="/" className="bg-green-100 p-2 rounded-md">
              Home
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoorVotePage;
