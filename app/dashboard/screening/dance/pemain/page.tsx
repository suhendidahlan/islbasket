"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { pemainDance, teamDance } from "@prisma/client";
import { useRouter, useSearchParams } from "next/navigation";
import { IoMdClose } from "react-icons/io";
import { SubmitButtonVerif } from "@/components/user/button";
import { useFormState } from "react-dom";
import { AiOutlineClose } from "react-icons/ai";
import { FiCheck } from "react-icons/fi";
import { updateDataPemainDanceScreening } from "@/components/dashboard/screening/dance/actions";
import {
  DokPemain,
  ImagePemain,
} from "@/components/registration/pemain/imagePemain";
import { DocEvent, ImageEvent } from "@/components/pageComponent/image/event";

const ListPemainsPage = () => {
  const params = useSearchParams();
  const id = params.get("id");
  const [verif, setVerif] = useState(false);
  const [pemainVerif, setPemainVerif] = useState<pemainDance>();
  const [team, setTeam] = useState<teamDance>();
  const [pemain, setPemain] = useState<pemainDance[]>([]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setPemain(data.pemain);
          setTeam(data.team);
          setVerif(false);
        });
    };
    fetching(`/api/dashboard/screening/dance/pemain?id=${id}`);
  }, []);

  const [state, formActionVerif] = useFormState(
    updateDataPemainDanceScreening.bind(
      null,
      pemainVerif ? pemainVerif.id : "",
    ),
    null,
  );
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setPemain(data.pemain);
          setTeam(data.team);
          setVerif(false);
        });
    };
    if (state?.message === "success") {
      fetching(`/api/dashboard/screening/dance/pemain?id=${id}`);
    }
  }, [state]);

  //
  const [nama, setNama] = useState("");
  const [tempatLahir, setTempatLahir] = useState("");
  const [tglLahir, setTglLahir] = useState("");
  const [noTelp, setNoTelp] = useState("");
  const [alamat, setAlamat] = useState("");
  const [statusVerif, setStatusVerif] = useState("");

  useEffect(() => {
    if (pemainVerif) {
      setNama(pemainVerif.nama || "");
      setTempatLahir(pemainVerif.tempatLahir || "");
      setTglLahir(pemainVerif.tanggalLahir || "");
      setNoTelp(pemainVerif.noTelp || "");
      setAlamat(pemainVerif.alamat || "");
      setStatusVerif(pemainVerif.statusVerif || "");
    }
  }, [pemainVerif]);

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-[18px] laptop:text-[22px] font-bold">
            SQUAD LIST
          </div>
        </div>
        <div className="flex w-full">
          <div className="w-[20%]">
            <Image
              src={team?.logo || "/user.jpg"}
              alt=""
              width={100}
              height={100}
              className="rounded-t-md px-2 mx-2"
            />
          </div>
          <div className="mx-2 w-[80%]">
            <div className="text-xl bg-stone-100 p-2">
              <p className="font-bold">{team?.namaSekolah}</p>
            </div>
            <div className="flex text-sm">
              <p>Nama Team :</p>
              <p className="mx-2 font-bold">{team?.namaTim}</p>
            </div>
          </div>
        </div>
        <div className="m-2">
          <div className="text-center font-bold bg-stone-100 p-2 mb-1">
            PEMAIN
          </div>
          <div className="flex bg-stone-100 text-[12px] items-center py-2 font-bold">
            <div className="w-[5%] px-1 mx-1">No</div>
            <div className="w-[10%]">Foto</div>
            <div className="w-[5%]">N.P</div>
            <div className="w-[20%]">Nama</div>
            <div className="w-[10%]">Posisi</div>
            <div className="w-[10%]">No. Telp</div>
            <div className="w-[10%]">TTL</div>
            <div className="w-[10%]">K. Pelajar</div>
            <div className="w-[10%]">Statement</div>
            <div className="flex items-center w-[10%]">Action</div>
          </div>
          {pemain.map((item: pemainDance, no: any) => (
            <div
              className="flex border-b text-[12px] items-center p-1"
              key={item.id}
            >
              <div
                className={`${item.statusVerif === "lolos" && `bg-green-500`} ${
                  item.statusVerif === "gagal" && `bg-red-500`
                } w-[5%] px-1 mx-1`}
              >
                {no + 1}
              </div>
              <div className="w-[10%]">
                {/* <Image
                  src={item.foto}
                  alt=""
                  width={100}
                  height={100}
                  className="rounded-t-md w-[80px]"
                /> */}
                <ImageEvent
                  src={item.keyFoto}
                  alt=""
                  width={100}
                  height={100}
                  myClass="rounded-t-md w-[80px]"
                />
              </div>
              <div className="w-[20%]">{item.nama}</div>
              <div className="w-[10%]">{item.noTelp}</div>
              <div className="w-[10%]">
                {item.tempatLahir}, {item.tanggalLahir}
              </div>
              <div
                className={`w-[10%] italic ${item.kartuPelajar === "/dokumen.jpg" ? `text-red-500` : `text-green-500`}`}
              >
                {item.kartuPelajar === "/dokumen.jpg" ? (
                  <AiOutlineClose size={20} />
                ) : (
                  <FiCheck size={20} />
                )}
              </div>
              <div
                className={`w-[10%] italic ${item.statement === "/dokumen.jpg" ? `text-red-500` : `text-green-500`}`}
              >
                {item.statement === "/dokumen.jpg" ? (
                  <AiOutlineClose size={20} />
                ) : (
                  <FiCheck size={20} />
                )}
              </div>
              <div
                className="cursor-pointer flex items-center w-[10%]"
                onClick={() => {
                  setPemainVerif(item);
                  setVerif(!verif);
                }}
              >
                Verif
              </div>
            </div>
          ))}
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
              <Link href={pemainVerif?.foto || ""}>
                {/* <Image
                  src={pemainVerif?.foto || "/user.jpg"}
                  alt=""
                  width={350}
                  height={350}
                  className="rounded-t-md px-2"
                /> */}
                <ImageEvent
                  src={pemainVerif?.keyFoto || "/user.jpg"}
                  alt=""
                  width={350}
                  height={350}
                  myClass="rounded-t-md px-2"
                />
              </Link>
            </div>
            <div className="m-1">
              <Link href={pemainVerif?.kartuPelajar || ""}>
                <DocEvent
                  src={pemainVerif?.keyKartuPelajar || "/dokumen.jpg"}
                  alt=""
                  width={350}
                  height={350}
                  myClass="rounded-t-md px-2"
                />
              </Link>
            </div>
            <div className="m-1">
              <Link href={pemainVerif?.statement || ""}>
                <DocEvent
                  src={pemainVerif?.keyStatement || "/dokumen.jpg"}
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
                  <p className="text-sm font-bold">Nama Lengkap :</p>
                  <input
                    type="text"
                    name="nama"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Nama Lengkap..."
                    value={nama}
                    onChange={(e: any) => setNama(e.target.value)}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.nama}
                    </p>
                  </div>
                </div>
                <div className="">
                  <p className="text-sm font-bold">Tempat Lahir :</p>
                  <input
                    type="text"
                    name="tempatLahir"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Tempat Lahir..."
                    value={tempatLahir}
                    onChange={(e: any) => setTempatLahir(e.target.value)}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.tempatLahir}
                    </p>
                  </div>
                </div>
                <div className="">
                  <p className="text-sm font-bold">Tanggal Lahir :</p>
                  <input
                    type="date"
                    name="tanggalLahir"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Tempat Lahir..."
                    value={tglLahir}
                    onChange={(e: any) => setTglLahir(e.target.value)}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.tanggalLahir}
                    </p>
                  </div>
                </div>
                <div className="">
                  <p className="text-sm font-bold">Nomor Telp / WA :</p>
                  <input
                    type="text"
                    name="noTelp"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="No Telp / WA..."
                    value={noTelp}
                    onChange={(e: any) => setNoTelp(e.target.value)}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.noTelp}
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
                <p className="text-sm p-1">Foto :</p>
                <input
                  type="file"
                  name="foto"
                  className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.foto}
                  </p>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <p className="text-sm p-1">Kartu Pelajar :</p>
                <input
                  type="file"
                  name="kartuPelajar"
                  className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.kartuPelajar}
                  </p>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <p className="text-sm p-1">Statement :</p>
                <input
                  type="file"
                  name="statement"
                  className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.statement}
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
                  <option value="Belum Terverifikasi">
                    Belum Terverifikasi
                  </option>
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

export default ListPemainsPage;
