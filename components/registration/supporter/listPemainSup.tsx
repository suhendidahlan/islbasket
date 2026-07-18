"use client";
import type { pemainSup } from "@prisma/client";
import React, { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { useFormState, useFormStatus } from "react-dom";
import { SubmitButton } from "./button";
import {
  fillDataPemainUpdateSup,
  resetPemainSup,
  scanPemainRegisEmailSup,
} from "./actions";
import Image from "next/image";
import QRCodeImage from "@/components/pageComponent/qrcode/qrCodeImage";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { TfiClose } from "react-icons/tfi";
import { ImageEvent } from "@/components/pageComponent/image/event";

const ResetBtn = () => {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Reseting..." : "Reset"}
    </button>
  );
};

const ListPemainSup = ({ idTeam }: { idTeam: string }) => {
  const [pemain, setPemain] = useState<pemainSup[]>([]);
  const [jabatan, setJabatan] = useState<pemainSup[]>([]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setPemain(data.pemain);
          setJabatan(data.jabatan);
        });
    };
    fetching(`/api/registration/supporter/listPemain?idTeam=${idTeam}`);
  }, []);

  const fetchingPemain = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setPemain(data.pemain);
        setIdPemain("");
        setEmail("");
        setKlikEmail(false);
        setKlik(false);
      });
  };

  // REGIS EMAIL
  const [klikEmail, setKlikEmail] = useState(false);
  const [idPemain, setIdPemain] = useState("");
  const [email, setEmail] = useState("");
  const [fail, setFail] = useState("");

  const [stateEmail, formActionEmail] = useFormState(
    scanPemainRegisEmailSup.bind(null, idPemain),
    null,
  );

  //FORM PEMAIN
  const metode = "multi";
  const [klik, setKlik] = useState(false);
  const [myPemain, setMyPemain] = useState<pemainSup>();
  const [gagal, setGagal] = useState("");
  const [state, formAction] = useFormState(
    fillDataPemainUpdateSup.bind(null, idPemain),
    null,
  );

  //reset pemain
  const [stateReset, formActionReset] = useFormState(
    resetPemainSup.bind(null, idPemain),
    null,
  );

  useEffect(() => {
    if (stateEmail?.message === "success") {
      fetchingPemain(`/api/registration/supporter/listPemain?idTeam=${idTeam}`);
    } else {
      setFail("failed");
    }
  }, [stateEmail]);

  useEffect(() => {
    if (state?.message === "success") {
      fetchingPemain(`/api/registration/supporter/listPemain?idTeam=${idTeam}`);
    }
  }, [state]);

  useEffect(() => {
    if (stateReset?.message === "success") {
      fetchingPemain(`/api/registration/supporter/listPemain?idTeam=${idTeam}`);
    }
  }, [stateReset]);

  //view
  const [view, setView] = useState("");

  return (
    <div className="">
      <div className="my-4">
        {jabatan.map((jab: pemainSup) => {
          const allPemain = pemain.filter((pm) => pm.jabatan === jab.jabatan);
          return (
            <div className="" key={jab.id}>
              <div className="px-4 font-bold border-b mb-2">
                {jab.jabatan.toUpperCase()} LIST
              </div>
              <div className="laptop:grid laptop:grid-cols-3 laptop:gap-x-3">
                {allPemain.map((item: pemainSup, no: any) => (
                  <div
                    className="my-10 bg-blue-100 py-7 rounded-md shadow-md"
                    key={item.id}
                  >
                    <div className="m-2 laptop:m-4">
                      <div className="font-bold px-4 text-xl">
                        <p># {no + 1}</p>
                      </div>
                      <div className="px-4">
                        <div className="flex justify-around items-center">
                          <div
                            className="cursor-pointer"
                            onClick={() => setView(item.keyFoto)}
                          >
                            <ImageEvent
                              src={item.keyFoto}
                              alt=""
                              width={100}
                              height={100}
                              myClass=""
                            />
                          </div>
                          <div className="">
                            <div className="flex justify-center">
                              <QRCodeImage data={item.id} width={100} />
                            </div>
                            <div className="text-xs text-center mt-2">
                              <p className="italic text-slate-500">
                                ID Player :{" "}
                              </p>
                              <p className="font-bold tracking-wide mt-1">
                                {item.idUser}
                              </p>
                            </div>
                          </div>
                        </div>
                        {item.email === "" ? (
                          <div className="text-center pt-7">
                            Akun pemain belum terdaftar. Silahkan daftarkan
                            terlebih dahulu.
                          </div>
                        ) : (
                          <div className="">
                            <div className="text-xs mx-4 mt-4 mb-2">
                              <div className="text-slate-500">
                                Nama Lengkap :
                              </div>
                              <div className="text-black font-bold tracking-wide my-1 bg-white">
                                {item.nama}
                              </div>
                            </div>
                            <div className="text-xs mx-4 my-2">
                              <div className="text-slate-500">Email :</div>
                              <div className="text-black font-bold tracking-wide my-1 bg-white">
                                {item.email}
                              </div>
                            </div>
                            <div className="text-xs mx-4 my-2">
                              <div className="text-slate-500">No HP / Wa :</div>
                              <div className="text-black font-bold tracking-wide my-1 bg-white">
                                {item.noTelp}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="">
                      {item.email === "" ? (
                        <div
                          onClick={() => {
                            setKlikEmail(!klikEmail);
                            setIdPemain(item.id);
                            setMyPemain(item);
                            setFail("");
                          }}
                          className="cursor-pointer flex justify-center text-center bg-stone-100 mx-10 border border-slate-300 rounded-xl px-3 py-1 shadow-md"
                        >
                          <MdOutlineAlternateEmail
                            size={25}
                            className="text-slate-500"
                          />
                          <p>Register Email</p>
                        </div>
                      ) : (
                        <div className="">
                          <div
                            className={`flex py-2 justify-around items-center mt-4 cursor-pointer`}
                          >
                            <div
                              onClick={() => {
                                setKlik(!klik);
                                setMyPemain(item);
                                setIdPemain(item.id);
                              }}
                              className="cursor-pointer bg-slate-700 text-white rounded-md px-10 py-1 shadow-md"
                            >
                              Isi Data
                            </div>
                            <div>
                              <form
                                action={formActionReset}
                                className="shadow-md bg-stone-100 text-red-500 rounded-md px-10 py-1"
                              >
                                <div
                                  className=""
                                  onClick={() => setIdPemain(item.id)}
                                >
                                  <ResetBtn />
                                </div>
                              </form>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div
        className={`${
          klikEmail ? `top-0 opacity-100` : `-top-[100%] opacity-0`
        } w-full bg-stone-500/80 fixed laptop:w-[80%] h-screen overflow-y-scroll z-50 ease-out duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%] laptop:mx-[20%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlikEmail(!klikEmail);
                setEmail("");
                setFail("");
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="mt-4">
            <p className="font-bold text-xl text-center bg-stone-100 rounded-md p-2">
              FORM {myPemain?.jabatan === "pemain" ? `PEMAIN` : `OFFICIAL`}
            </p>
            <form action={formActionEmail} className="mx-6">
              <div className="mb-2 pt-2">
                <p className="text-xs font-bold my-2">Email :</p>
                <input
                  type="text"
                  name="email"
                  className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                  placeholder="Masukan Email..."
                  onChange={(e: any) => setEmail(e.target.value)}
                  value={email}
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">{}</p>
                </div>
              </div>
              <p className="text-sm text-red-500 mt-2">{}</p>
              <div className="mb-2 pt-4">
                <SubmitButton label="upload" />
              </div>
            </form>
            {fail !== "" ? (
              <p className="text-sm text-red-500 mt-2">
                Email Belum Terdaftar !
              </p>
            ) : (
              <></>
            )}
            <div className="text-center my-4 bg-stone-100 mx-2 p-2">
              <p>Pastikan email sudah terdaftar sebagai akun.</p>
            </div>
            <div className="text-center text-xs italic text-slate-500">
              <p>
                Seluruh pemain dan official harus memiliki akun terlebih dahulu
                untuk melanjutkan proses pendaftaran.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${
          klik ? `top-0 opacity-100` : `-top-[100%] opacity-0`
        } w-full bg-stone-500/80 fixed laptop:w-[80%] h-screen overflow-y-scroll z-50 ease-out duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%] laptop:mx-[20%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlik(!klik);
                setEmail("");
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="mt-4">
            <p className="font-bold text-xl text-center bg-stone-100 rounded-md p-2">
              FORM {myPemain?.jabatan === "pemain" ? `PEMAIN` : `OFFICIAL`}
            </p>
            <div>
              <form action={formAction} className="mx-6">
                <input
                  type="text"
                  name="metode"
                  className="hidden"
                  defaultValue={metode}
                />
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">Nama Lengkap :</p>
                  <input
                    type="text"
                    name="nama"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Nama Lengkap..."
                    defaultValue={myPemain?.nama || ""}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.nama}
                    </p>
                  </div>
                </div>
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">
                    Nomor Telp/ Whatsapp :
                  </p>
                  <input
                    type="number"
                    name="noTelp"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Nomor Telp / Whatsapp..."
                    defaultValue={myPemain?.noTelp || ""}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.noTelp}
                    </p>
                  </div>
                </div>
                <div className="mb-4 pt-2">
                  <p className="text-xs font-bold my-2">
                    Foto{" "}
                    {myPemain?.jabatan === "pemain" ? `Pemain` : `Official`} :
                  </p>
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
                {/* {gagal !== "" ? (
                  <p className="text-sm text-red-500 mt-2">
                    Data Pemain Belum Memiliki Akun. Silahkan buat akun
                    masing-masing pemain.
                  </p>
                ) : (
                  <></>
                )} */}
                <p className="text-sm italic my-2 text-center">
                  File JPG / PNG max. size 1 MB
                </p>
                <div className="mb-2 pt-4">
                  <SubmitButton label="upload" />
                </div>
              </form>
              <div className="text-center my-4 bg-stone-100 mx-2 p-2">
                <p>Pastikan data diri yang anda masukkan benar dan sesuai.</p>
              </div>
              <div className="text-center text-xs italic text-slate-500">
                <p>
                  Jika sudah melakukan registrasi awal, tunggu informasi
                  berikutnya dari panitia penyelenggara.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${
          view !== ""
            ? `top-0 ease-out opacity-100`
            : `left-[-100%] ease-out opacity-0`
        } bg-stone-500/90 fixed w-screen laptop:w-[80%] h-screen z-50 duration-300 delay-300`}
      >
        <div className="laptop:mx-[25%]">
          <div className="flex justify-start mx-4 my-10">
            <button
              onClick={() => {
                setView("");
              }}
              className="active:bg-blue-200 font-bold text-white rounded-md cursor-pointer"
            >
              <TfiClose size={30} />
            </button>
          </div>
          <div className="flex items-center my-10">
            <div className="w-full">
              <div className="flex justify-center">
                <ImageEvent
                  src={view || "/user.jpg"}
                  alt="gambar"
                  width={330}
                  height={330}
                  myClass="w-[100%]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListPemainSup;
