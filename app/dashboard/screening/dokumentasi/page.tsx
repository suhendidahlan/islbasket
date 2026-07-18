"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { vendorDok } from "@prisma/client";
import { useSearchParams } from "next/navigation";
import { IoMdClose } from "react-icons/io";
import { SubmitButtonVerif } from "@/components/user/button";
import { useFormState } from "react-dom";
import { updateDataVendorDokScreening } from "@/components/dashboard/screening/dokumentasi/actions";

const ListTeamPage = () => {
  const params = useSearchParams();
  const idRegional = params.get("idRegional");
  const [verif, setVerif] = useState(false);
  const [teamVerif, setTeamVerif] = useState<vendorDok>();
  const [teams, setTeams] = useState<vendorDok[]>([]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setTeams(data.teams);
          setVerif(false);
        });
    };
    fetching(
      `/api/dashboard/screening/dokumentasi/team?idRegional=${idRegional}`,
    );
  }, []);
  const [state, formActionVerif] = useFormState(
    updateDataVendorDokScreening.bind(null, teamVerif ? teamVerif.id : ""),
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
          setVerif(false);
        });
    };
    if (state?.message === "success") {
      fetching(
        `/api/dashboard/screening/dokumentasi/team?idRegional=${idRegional}`,
      );
    }
  }, [state]);

  //verif
  const [namaVendor, setNamaVendor] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [noTelp, setNoTelp] = useState("");
  const [link, setLink] = useState("");
  const [statusVerif, setStatusVerif] = useState("");
  useEffect(() => {
    if (teamVerif) {
      setNamaVendor(teamVerif.namaVendor || "");
      setDeskripsi(teamVerif.deskripsi || "");
      setNoTelp(teamVerif.noTelp || "");
      setLink(teamVerif.link || "");
      setStatusVerif(teamVerif.statusVerif || "");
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
          <div className="">
            <div className={`text-center font-bold p-2 mb-1`}>List Teams</div>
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
            {teams.map((tim, no: any) => {
              return (
                <div className="" key={tim.id}>
                  <div className="flex border-b text-[12px] items-center p-1">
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
                    <div className="w-[20%]">
                      <Link
                        href={`/dashboard/screening/dokumentasi/pemain?id=${tim.id}`}
                      >
                        {tim.namaVendor}
                      </Link>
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
          <div className="flex"></div>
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
                    value={namaVendor}
                    onChange={(e: any) => setNamaVendor(e.target.value)}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.namaVendor}
                    </p>
                  </div>
                </div>
                <div className="">
                  <p className="text-sm font-bold">Deskripsi :</p>
                  <input
                    type="text"
                    name="deskripsi"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Deskripsi..."
                    value={deskripsi}
                    onChange={(e: any) => setDeskripsi(e.target.value)}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.deskripsi}
                    </p>
                  </div>
                </div>
                <div className="">
                  <p className="text-sm font-bold">No Telp :</p>
                  <input
                    type="text"
                    name="noTelp"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="No Telp..."
                    value={noTelp}
                    onChange={(e: any) => setNoTelp(e.target.value)}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.noTelp}
                    </p>
                  </div>
                </div>
                <div className="">
                  <p className="text-sm font-bold">Link :</p>
                  <input
                    type="text"
                    name="link"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Link..."
                    value={link}
                    onChange={(e: any) => setLink(e.target.value)}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.link}
                    </p>
                  </div>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <p className="text-sm p-1">Logo :</p>
                <input
                  type="file"
                  name="logo"
                  className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.logo}
                  </p>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <p className="text-sm font-bold">Status Verif :</p>
                <select
                  name="statusVerif"
                  className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                  value={statusVerif}
                  onChange={(e: any) => setStatusVerif(e.target.value)}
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
