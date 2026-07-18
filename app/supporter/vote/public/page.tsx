"use client";
import React, { useEffect, useState } from "react";
import { babakSup, kompetisiSup, nilaiSup, pVote } from "@prisma/client";
import { useFormState } from "react-dom";
import { storeDataPVote } from "@/components/supporter/vote/actions";
import { ArrowRight } from "lucide-react";
import { SubmitButtonVotePublic } from "@/components/supporter/vote/button";
import { useRouter, useSearchParams } from "next/navigation";
import NavbarSupporter from "@/components/supporter/navbar/navSupporter";

const PublicVotePage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const searchParams = useRouter();
  const [session, setSession] = useState<any>();
  const [comp, setComp] = useState<kompetisiSup>();
  const [reg, setReg] = useState<babakSup>();
  const [teams, setTeams] = useState<nilaiSup[]>([]);
  const [vote, setVote] = useState<pVote>();
  const user = session?.user;
  const role = user?.role;
  const [state, formAction] = useFormState(storeDataPVote, null);
  const idUser = user?.id;

  const [voting, setVoting] = useState("");

  const [page, setPage] = useState(true);
  if (page != true) {
    searchParams.push("/notFound");
  }

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setComp(data.comp);
        setReg(data.reg);
        setTeams(data.teams);
        setVote(data.vote);
        setVoting("");
      });
  };

  useEffect(() => {
    fetching(`/api/supporter/vote?idBabak=${search}`);
  }, []);

  useEffect(() => {
    if (state?.message === "success") {
      fetching(`/api/supporter/vote?idBabak=${search}`);
      window.scrollTo(0, 0);
    }
  }, [state]);

  return (
    <div className="">
      <NavbarSupporter data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="mt-8 mx-4 font-bold">PUBLIC VOTE FOR SUPPORTER</div>
      {session ? (
        <div className="">
          <div className="m-2 p-2 bg-stone-100 rounded-md text-sm laptop:w-[50%]">
            <div className="flex justify-between px-2">
              <p className="text-slate-600">ID :</p>
              <p className="">{vote?.id}</p>
            </div>
            <div className="flex justify-between px-2">
              <p className="text-slate-600">Name :</p>
              <p className="">{vote?.nama}</p>
            </div>
            <div className="flex justify-between px-2">
              <p className="text-slate-600">Vote For :</p>
              <div className="font-bold">
                {comp?.id === vote?.idKompetisi ? (
                  <div className="">
                    {vote?.tim} ({vote?.sekolah})
                  </div>
                ) : (
                  <div className="">-</div>
                )}
              </div>
            </div>
          </div>
          <div className="my-10">
            <div className="m-4">
              <form action={formAction}>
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
                  defaultValue={vote ? vote.id : ""}
                />
                <input
                  type="text"
                  name="vote"
                  value={voting}
                  onChange={(e: any) => setVoting(e.target.value)}
                  className="hidden"
                />
                <div className="laptop:grid laptop:grid-cols-3 laptop:gap-4">
                  {teams.map((item: nilaiSup, no: number) => (
                    <div
                      className={
                        item.performYt == null || item.performYt === ""
                          ? `hidden`
                          : `my-10 bg-stone-100 rounded-md`
                      }
                      key={item.id}
                    >
                      <div className="">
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
                          <p className="text-xs text-slate-600">
                            Silahkan klik save untuk vote tim suporter pilihan
                            anda.
                          </p>
                          <div className="mb-4 pt-4">
                            <SubmitButtonVotePublic label="upload" />
                          </div>
                        </div>
                      ) : (
                        <div className="flex justify-between items-center p-2">
                          <div
                            className={`${vote?.idTeam === item.id ? `w-[60%]` : `w-[70%]`}`}
                          >
                            {item.namaTim}
                          </div>
                          <div
                            className={`flex items-center justify-between rounded-md p-1 ${vote?.idTeam === item.id ? `bg-sky-500 text-white w-[40%]` : `bg-green-100 w-[30%]`}`}
                          >
                            <button
                              value={item.id}
                              onClick={(e: any) => {
                                setVoting(e.target.value);
                              }}
                            >
                              {vote?.idTeam === item.id ? `Voted` : `Vote`}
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
              Untuk melakukan vote, anda harus memiliki akun. Silahkan masuk ke
              akun anda atau register jika belum memiliki.
            </p>
          </div>
          <p className="text-center text-xs text-slate-600 italic">
            Silahkan Klik Login / Register.
          </p>
          <div className="flex justify-center mt-4 mb-10">
            <button
              onClick={() => searchParams.push("/login")}
              className="bg-green-100 p-2 rounded-md"
            >
              Login / Register
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PublicVotePage;
