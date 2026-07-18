"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { nomorTanding, team } from "@prisma/client";
import { useSearchParams } from "next/navigation";
import { IoMdClose } from "react-icons/io";
import { SubmitButtonVerif } from "@/components/user/button";
import { useFormState } from "react-dom";
import { updateDataTeamScreening } from "@/components/dashboard/teams/actions";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { FiCheck } from "react-icons/fi";
import { AiOutlineClose } from "react-icons/ai";
import { DocEvent, ImageEvent } from "@/components/pageComponent/image/event";

const ListTeamPage = () => {
  const params = useSearchParams();
  const idRegional = params.get("idRegional");
  const [verif, setVerif] = useState(false);
  const [teamVerif, setTeamVerif] = useState<team>();
  const [teams, setTeams] = useState<team[]>([]);
  const [noTanding, setNoTanding] = useState<nomorTanding[]>([]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setTeams(data.teams);
          setNoTanding(data.nomorTanding);
          setVerif(false);
        });
    };
    fetching(`/api/dashboard/screening/teams?idRegional=${idRegional}`);
  }, []);
  const [state, formActionVerif] = useFormState(
    updateDataTeamScreening.bind(null, teamVerif ? teamVerif.id : ""),
    null,
  );
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setTeams(data.teams);
          setNoTanding(data.nomorTanding);
          setVerif(false);
        });
    };
    if (state?.message === "success") {
      fetching(`/api/dashboard/screening/teams?idRegional=${idRegional}`);
    }
  }, [state]);

  //verif
  const [namaTim, setNamaTim] = useState("");
  const [julukan, setJulukan] = useState("");
  const [supporter, setSupporter] = useState("");
  const [alamat, setAlamat] = useState("");
  useEffect(() => {
    if (teamVerif) {
      setNamaTim(teamVerif.namaTim || "");
      setJulukan(teamVerif.julukan || "");
      setSupporter(teamVerif.namaSuporter || "");
      setAlamat(teamVerif.alamat || "");
    }
  }, [teamVerif]);

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-[18px] laptop:text-[22px] font-bold">
            TEAM LIST
          </div>
        </div>
        <div className="m-2">
          {noTanding.map((item) => {
            const listTeam = teams.filter(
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
                  <div className="w-[5%] px-1 mx-1">No</div>
                  <div className="w-[5%]">Logo</div>
                  <div className="w-[20%]">Tim Sekolah</div>
                  <div className="w-[10%]">Bayar</div>
                  <div className="w-[10%]">Status Adm</div>
                  <div className="w-[5%]">Pyr</div>
                  <div className="w-[5%]">Ofc</div>
                  <div className="w-[10%]">Surat Ijin</div>
                  <div className="w-[10%]">Statement</div>
                  <div className="w-[10%]">Jersey</div>
                  <div className="flex items-center justify-between w-[10%]">
                    Action
                  </div>
                </div>
                {listTeam.map((tim, no: any) => {
                  let adm;
                  if (
                    tim.bayarJumlah == tim.admJumlah ||
                    tim.bayarJumlah > tim.admJumlah
                  ) {
                    adm = "Lunas";
                  } else {
                    adm = "Belum Lunas";
                  }
                  return (
                    <div className="" key={tim.id}>
                      <div className="flex border-b text-[12px] items-center p-1">
                        <div
                          className={`${
                            tim.statusVerif === "lolos" && `bg-green-500`
                          } ${
                            tim.statusVerif === "gagal" && `bg-red-500`
                          } w-[5%] px-1 mx-1`}
                        >
                          {no + 1}
                        </div>
                        <div className="w-[5%]">
                          <Image
                            src={tim.logo}
                            alt=""
                            width={100}
                            height={100}
                            className="rounded-t-md w-[35px]"
                          />
                        </div>
                        <div className="w-[20%]">
                          <Link
                            href={`/dashboard/screening/pemain?id=${tim.id}`}
                          >
                            {tim.namaSekolah}
                          </Link>
                        </div>
                        <div className="w-[10%]">
                          {rupiah.format(tim.bayarJumlah)}
                        </div>
                        <div
                          className={`${
                            adm === "Lunas" ? `text-green-500` : `text-red-500`
                          } w-[10%]`}
                        >
                          {adm}
                        </div>
                        <div className="w-[5%]">12</div>
                        <div className="w-[5%]">12</div>
                        <div
                          className={`w-[10%] italic ${tim.suratIjin === "/dokumen.jpg" ? `text-red-500` : `text-green-500`}`}
                        >
                          {tim.suratIjin === "/dokumen.jpg" ? (
                            <AiOutlineClose size={20} />
                          ) : (
                            <FiCheck size={20} />
                          )}
                        </div>
                        <div
                          className={`w-[10%] italic ${tim.suratPernyataan === "/dokumen.jpg" ? `text-red-500` : `text-green-500`}`}
                        >
                          {tim.suratPernyataan === "/dokumen.jpg" ? (
                            <AiOutlineClose size={20} />
                          ) : (
                            <FiCheck size={20} />
                          )}
                        </div>
                        <div
                          className={`w-[10%] italic ${tim.jersey === "/user.jpg" ? `text-red-500` : `text-green-500`}`}
                        >
                          {tim.jersey === "/user.jpg" ? (
                            <AiOutlineClose size={20} />
                          ) : (
                            <FiCheck size={20} />
                          )}
                        </div>
                        <div
                          className="cursor-pointer flex items-center justify-between w-[10%]"
                          onClick={() => {
                            setTeamVerif(tim);
                            setVerif(!verif);
                          }}
                        >
                          Verif
                        </div>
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
        <div className="mt-16 bg-white p-4 rounded-xl">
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
          <div className="flex">
            <div className="m-1">
              <Link href={teamVerif?.suratIjin || ""}>
                <DocEvent
                  src={teamVerif?.keySuratIjin || "/dokumen.jpg"}
                  alt=""
                  width={350}
                  height={350}
                  myClass="rounded-t-md px-2"
                />
              </Link>
            </div>
            <div className="m-1">
              <Link href={teamVerif?.suratPernyataan || ""}>
                <DocEvent
                  src={teamVerif?.keySuratPernyataan || "/dokumen.jpg"}
                  alt=""
                  width={350}
                  height={350}
                  myClass="rounded-t-md px-2"
                />
              </Link>
            </div>
            <div className="m-1">
              <Link href={teamVerif?.jersey || ""}>
                <ImageEvent
                  src={teamVerif?.keyJersey || "/user.jpg"}
                  alt=""
                  width={350}
                  height={350}
                  myClass="rounded-t-md px-2"
                />
              </Link>
            </div>
          </div>
          <div className="w-[70%] mx-4">
            <form action={formActionVerif}>
              <div className="grid grid-cols-3 gap-4 my-4">
                <div className="">
                  <p className="text-sm font-bold">Nama Tim :</p>
                  <input
                    type="text"
                    name="namaTim"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Nama Team..."
                    value={namaTim}
                    onChange={(e: any) => setNamaTim(e.target.value)}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.namaTim}
                    </p>
                  </div>
                </div>
                <div className="">
                  <p className="text-sm font-bold">Julukan :</p>
                  <input
                    type="text"
                    name="julukan"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Julukan..."
                    value={julukan}
                    onChange={(e: any) => setJulukan(e.target.value)}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.julukan}
                    </p>
                  </div>
                </div>
                <div className="">
                  <p className="text-sm font-bold">Suporter :</p>
                  <input
                    type="text"
                    name="namaSuporter"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Nama Suporter..."
                    value={supporter}
                    onChange={(e: any) => setSupporter(e.target.value)}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.namaSuporter}
                    </p>
                  </div>
                </div>
              </div>
              <div className="">
                <p className="text-sm font-bold">Alamat :</p>
                <input
                  type="text"
                  name="alamat"
                  className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                  placeholder="Alamat..."
                  value={alamat}
                  onChange={(e: any) => setAlamat(e.target.value)}
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.alamat}
                  </p>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <p className="text-sm p-1">Surat Ijin Kepsek :</p>
                <input
                  type="file"
                  name="suratIjin"
                  className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.suratIjin}
                  </p>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <p className="text-sm p-1">Surat Pernyataan :</p>
                <input
                  type="file"
                  name="suratPernyataan"
                  className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.suratPernyataan}
                  </p>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <p className="text-sm p-1">Jersey Team :</p>
                <input
                  type="file"
                  name="jersey"
                  className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.jersey}
                  </p>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <p className="text-sm font-bold">Status Verif :</p>
                <select
                  name="statusVerif"
                  className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                  defaultValue={teamVerif?.statusVerif || ""}
                >
                  <option value="lolos">Lolos</option>
                  <option value="pending">Pending</option>
                  <option value="gagal">Gagal</option>
                </select>
              </div>
              <div className="mb-4 pt-4">
                <SubmitButtonVerif label="upload" />
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListTeamPage;
