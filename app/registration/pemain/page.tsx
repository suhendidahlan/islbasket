"use client";
import Navbar from "@/components/pageComponent/navbar/page";
import Image from "next/image";
import { useEffect, useState } from "react";
import { jabatan, pemain, User } from "@prisma/client";
import Link from "next/link";
import QRCodeImage from "@/components/pageComponent/qrcode/qrCodeImage";
import { Html5QrcodeScanner } from "html5-qrcode";
import { useSearchParams } from "next/navigation";
import { FiArrowDown, FiArrowUp } from "react-icons/fi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { useFormState, useFormStatus } from "react-dom";
import {
  fillDataOfficialUpdate,
  fillDataPemainUpdate,
  resetPemain,
} from "@/components/registration/pemain/actions";
import { IoMdClose } from "react-icons/io";
import { SubmitButton } from "@/components/dashboard/pemain/button";
import QRCode from "@/components/pageComponent/qrcode/qrCode";
import { DocEvent, ImageEvent } from "@/components/pageComponent/image/event";

const ResetBtn = () => {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Reseting..." : "Reset"}
    </button>
  );
};

const ScanPemainPage = () => {
  const search = useSearchParams();
  const idUser = search.get("idUser");
  const [bayar, setBayar] = useState(false);
  const [session, setSession] = useState();
  const [role, setRole] = useState("");
  const [user, setUser] = useState<User>();
  const [pemain, setPemain] = useState<pemain>();
  const [posPemain, setPosPemain] = useState<jabatan[]>([]);
  const [scanResult, setScanResult] = useState("");
  const [qrMyId, setQrMyId] = useState(false);
  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setRole(data.role);
        setUser(data.user);
        setPemain(data.pemain);
        setPosPemain(data.posPemain);
        setResScan("");
        setLoading(false);
        setIdPemain("");
        setKlik(false);
        setKlikOff(false);
        window.scrollTo(0, 0);
      });
  };
  useEffect(() => {
    fetching(`/api/pemain/registrasi?idUser=${idUser}`);
  }, []);

  // SCAN PEMAIN
  const [metode, setMetode] = useState("input");
  const [kode, setKode] = useState("");
  const [submitScan, setSubmitScan] = useState("");
  const [loading, setLoading] = useState(false);
  const [resScan, setResScan] = useState("");
  const [resError, setResError] = useState("");
  useEffect(() => {
    if (scanResult !== "") {
      setKode(scanResult);
    }
  }, [scanResult]);

  useEffect(() => {
    const fetchScan = async (url: string) => {
      const file = {
        metode,
        idUser,
        kodeScan: kode,
        nama: user?.name,
        email: user?.email,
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
          setResScan(data.res);
          setKode("");
          setSubmitScan("");
        });
    };
    if (submitScan !== "") {
      fetchScan(`/api/registration/pemain`);
    }
  }, [submitScan]);

  useEffect(() => {
    if (resScan === "success") {
      fetching(`/api/pemain/registrasi?idUser=${idUser}`);
      setBayar(false);
      window.scrollTo(0, 0);
    } else if (resScan === "error") {
      setResError("Proses Tidak Berhasil");
    } else if (resScan === "no") {
      setResError("ID Pemain Tidak Sesuai");
      setLoading(false);
    }
  }, [resScan]);

  const scanning = () => {
    const scanner = new Html5QrcodeScanner(
      "reader",
      {
        qrbox: {
          width: 250,
          height: 250,
        },
        fps: 5,
        rememberLastUsedCamera: false,
      },
      /* verbose= */ false,
    );
    scanner.render(success, error);
    function success(result: any) {
      scanner.clear();
      setScanResult(result);
    }
    function error(err: any) {
      // console.warn(err);
    }
  };
  useEffect(() => {
    if (metode === "scan") {
      scanning();
    }
  }, [metode]);

  useEffect(() => {
    const fetchScan = async (url: string) => {
      const file = {
        metode,
        idUser,
        kodeScan: kode,
        nama: user?.name,
        email: user?.email,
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
          setResScan(data.res);
          setKode("");
          setSubmitScan("");
        });
    };
    if (kode !== "" && metode === "scan") {
      fetchScan(`/api/registration/pemain`);
    }
  }, [kode]);

  const submitButton = (
    <div
      className={`my-10 p-2 text-center rounded-xl shadow-md ${loading == true ? `bg-slate-500 text-white` : `bg-slate-700 text-white`}`}
      onClick={() => {
        setSubmitScan("submit");
        setLoading(true);
      }}
    >
      {loading == true ? `Processing` : `Submit`}
    </div>
  );

  //SET PEMAIN
  //FORM PEMAIN
  const [klik, setKlik] = useState(false);
  const [klikOff, setKlikOff] = useState(false);
  const [myPemain, setMyPemain] = useState<pemain>();
  const [idPemain, setIdPemain] = useState("");
  const [gagal, setGagal] = useState("");
  const [state, formAction] = useFormState(
    fillDataPemainUpdate.bind(null, idPemain),
    null,
  );
  const [stateOff, formActionOff] = useFormState(
    fillDataOfficialUpdate.bind(null, idPemain),
    null,
  );

  const [nama, setNama] = useState("");
  const [tempatLahir, setTempatLahir] = useState("");
  const [tglLahir, setTglLahir] = useState("");
  const [noTelp, setNoTelp] = useState("");
  const [alamat, setAlamat] = useState("");
  const [punggung, setPunggung] = useState("");
  const [posisi, setPosisi] = useState("");

  //reset pemain
  const [stateReset, formActionReset] = useFormState(
    resetPemain.bind(null, idPemain),
    null,
  );

  useEffect(() => {
    if (state?.message === "success") {
      fetching(`/api/pemain/registrasi?idUser=${idUser}`);
    }
  }, [state]);

  useEffect(() => {
    if (stateOff?.message === "success") {
      fetching(`/api/pemain/registrasi?idUser=${idUser}`);
    }
  }, [stateOff]);

  useEffect(() => {
    if (stateReset?.message === "success") {
      fetching(`/api/pemain/registrasi?idUser=${idUser}`);
    }
  }, [stateReset]);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <ScrollToTop />
      <div className="laptop:flex laptop:justify-center">
        <div className="laptop:w-[50%]">
          {session ? (
            <div className="">
              {pemain ? (
                <div className="">
                  <div className="bg-slate-100 my-6" key={pemain?.id}>
                    <div className="font-bold p-4 text-2xl">
                      <p>
                        #{" "}
                        {pemain.statusVerif === "lolos"
                          ? `MY ID CARD`
                          : `REGISTRATION`}
                      </p>
                    </div>
                    <div className="">
                      <div className="text-center">
                        <div className="my-4 flex justify-center">
                          {/* <Image
                        src={pemain ? pemain.foto : "/user.jpg"}
                        alt=""
                        width={160}
                        height={160}
                        className="w-[160px] rounded-xl"
                      /> */}
                          <ImageEvent
                            src={pemain ? pemain.keyFoto : "/user.jpg"}
                            alt="user.jpg"
                            width={160}
                            height={160}
                            myClass="w-[160px] rounded-xl"
                          />
                        </div>
                        <div className="text-xs text-center mt-2">
                          <p className="italic text-slate-500">ID Player : </p>
                          <p className="font-bold tracking-wide mt-1">
                            {pemain.idUser}
                          </p>
                        </div>
                      </div>
                      <div className="text-xs mx-4 mt-4 mb-2">
                        <div className="text-slate-500">Nama Lengkap :</div>
                        <div className="text-black font-bold tracking-wide my-1 bg-white">
                          {pemain?.nama}
                        </div>
                      </div>
                      <div className="text-xs mx-4 my-2">
                        <div className="text-slate-500">Email :</div>
                        <div className="text-black font-bold tracking-wide my-1 bg-white">
                          {pemain?.email}
                        </div>
                      </div>
                      <div className="text-xs mx-4 mt-4 mb-2">
                        <div className="text-slate-500">Alamat :</div>
                        <div className="text-black font-bold tracking-wide my-1 bg-white">
                          {pemain?.alamat}
                        </div>
                      </div>
                      <div className="flex">
                        <div className="w-1/2">
                          <div className="text-xs mx-4 my-2">
                            <div className="text-slate-500">Tim Sekolah :</div>
                            <div className="text-black font-bold tracking-wide my-1 bg-white">
                              {pemain?.timSekolah}
                            </div>
                          </div>
                          <div
                            className={
                              pemain.jabatan === "pemain"
                                ? `text-xs mx-4 my-2`
                                : `hidden`
                            }
                          >
                            <div className="text-slate-500">No. Punggung :</div>
                            <div className="text-black font-bold tracking-wide my-1 bg-white">
                              {pemain?.noPunggung}
                            </div>
                          </div>
                          <div className="text-xs mx-4 my-2">
                            <div className="text-slate-500">
                              Tempat TGL Lahir :
                            </div>
                            <div className="text-black font-bold tracking-wide my-1 bg-white">
                              {pemain?.tempatLahir}, {pemain?.tanggalLahir}
                            </div>
                          </div>
                          <div
                            className={
                              pemain.statusVerif === "lolos" ? `hidden` : ``
                            }
                          >
                            <div
                              className={
                                pemain.jabatan === "pemain"
                                  ? `text-xs mx-4 my-2`
                                  : `hidden`
                              }
                            >
                              <div className="text-slate-500">
                                Kartu Pelajar :
                              </div>
                              <div className="bg-green-400 text-center text-black font-bold tracking-wide my-1 bg-white">
                                {pemain.kartuPelajar === "/dokumen.jpg"
                                  ? "Belum"
                                  : "Terinput"}
                              </div>
                            </div>
                            <div className="text-xs mx-4 my-2">
                              <div className="text-slate-500">
                                Status Verifikasi :
                              </div>
                              <div className="bg-green-400 text-center text-black font-bold tracking-wide my-1 bg-white">
                                {pemain?.statusVerif}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="w-1/2">
                          <div className="text-xs mx-4 my-2">
                            <div className="text-slate-500">Category :</div>
                            <div className="text-black font-bold tracking-wide my-1 bg-white">
                              {pemain?.noTanding}
                            </div>
                          </div>
                          <div
                            className={
                              pemain.jabatan === "pemain"
                                ? `text-xs mx-4 my-2`
                                : `hidden`
                            }
                          >
                            <div className="text-slate-500">Posisi Main:</div>
                            <div className="text-black font-bold tracking-wide my-1 bg-white">
                              {pemain?.posMain}
                            </div>
                          </div>
                          <div className="text-xs mx-4 my-2">
                            <div className="text-slate-500">No HP / Wa :</div>
                            <div className="text-black font-bold tracking-wide my-1 bg-white">
                              {pemain?.noTelp}
                            </div>
                          </div>
                          <div
                            className={
                              pemain.statusVerif === "lolos" ? `hidden` : ``
                            }
                          >
                            <div
                              className={
                                pemain.jabatan === "pemain"
                                  ? `text-xs mx-4 my-2`
                                  : `hidden`
                              }
                            >
                              <div className="text-slate-500">
                                Surat Statement :
                              </div>
                              <div className="text-black font-bold tracking-wide my-1 bg-white">
                                {pemain.statement === "/dokumen.jpg"
                                  ? "Belum"
                                  : "Terinput"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className={pemain.statusVerif === "lolos" ? `hidden` : ``}
                    >
                      <div
                        className={
                          pemain.jabatan === "pemain"
                            ? `flex justify-around items-center`
                            : `hidden`
                        }
                      >
                        <div className="text-center">
                          <div className="my-4 flex justify-center">
                            <DocEvent
                              src={
                                pemain ? pemain.keyKartuPelajar : "/dokumen.jpg"
                              }
                              alt="dokumen.jpg"
                              width={130}
                              height={130}
                              myClass="w-[130px] rounded-xl"
                            />
                          </div>
                          <p>(Kartu Pelajar)</p>
                        </div>
                        <div className="text-center">
                          <div className="my-4 flex justify-center">
                            <DocEvent
                              src={
                                pemain ? pemain.keyStatement : "/dokumen.jpg"
                              }
                              alt="dokumen.jpg"
                              width={130}
                              height={130}
                              myClass="w-[130px] rounded-xl"
                            />
                          </div>
                          <p>(Statement)</p>
                        </div>
                      </div>
                    </div>
                    <div className="">
                      <div className="">
                        {pemain.statusVerif === "Belum Terverifikasi" ? (
                          <div className="">
                            <div
                              className={`flex py-2 justify-around items-center mt-4 cursor-pointer`}
                            >
                              {pemain.posisi === "pemain" ? (
                                <div
                                  onClick={() => {
                                    setKlik(!klik);
                                    setMyPemain(pemain);
                                    setIdPemain(pemain.id);
                                    setNama(pemain.nama || "");
                                    setTempatLahir(pemain.tempatLahir || "");
                                    setTglLahir(pemain.tanggalLahir || "");
                                    setNoTelp(pemain.noTelp || "");
                                    setAlamat(pemain.alamat || "");
                                    setPunggung(pemain.noPunggung || "");
                                    setPosisi(pemain.posMain || "");
                                  }}
                                  className="bg-slate-700 text-white rounded-md px-10 py-1 shadow-md"
                                >
                                  Isi Data
                                </div>
                              ) : (
                                <div
                                  onClick={() => {
                                    setKlikOff(!klikOff);
                                    setMyPemain(pemain);
                                    setIdPemain(pemain.id);
                                    setNama(pemain.nama || "");
                                    setTempatLahir(pemain.tempatLahir || "");
                                    setTglLahir(pemain.tanggalLahir || "");
                                    setNoTelp(pemain.noTelp || "");
                                    setAlamat(pemain.alamat || "");
                                  }}
                                  className="bg-slate-700 text-white rounded-md px-10 py-1 shadow-md"
                                >
                                  Isi Data
                                </div>
                              )}
                              <div>
                                <form
                                  action={formActionReset}
                                  className="shadow-md bg-stone-100 text-red-500 rounded-md px-10 py-1"
                                >
                                  <div
                                    className=""
                                    onClick={() => setIdPemain(pemain.id)}
                                  >
                                    <ResetBtn />
                                  </div>
                                </form>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className=""></div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div
                    className={
                      bayar
                        ? `flex items-center justify-center br-slate-100`
                        : `hidden`
                    }
                  >
                    <button
                      className={`mx-1 px-8 py-2 rounded-md ${
                        metode === "input"
                          ? `bg-slate-500 text-white`
                          : `bg-stone-100`
                      }`}
                      onClick={() => {
                        setMetode("input");
                        setResError("");
                        setResScan("");
                      }}
                    >
                      Input
                    </button>
                    <button
                      className={`mx-1 px-8 py-2 rounded-md ${
                        metode === "scan"
                          ? `bg-slate-500 text-white`
                          : `bg-stone-100`
                      }`}
                      onClick={() => {
                        setMetode("scan");
                        setResError("");
                        setResScan("");
                      }}
                    >
                      Scan
                    </button>
                  </div>
                  <div
                    className={
                      bayar
                        ? `flex items-center justify-center br-slate-100`
                        : `hidden`
                    }
                  >
                    {metode === "scan" ? (
                      <div className="flex items-center justify-center br-slate-100">
                        <div className="bg-white rounded-sm shadow p-8">
                          <h1 className="text-2xl font-bold mb-5">
                            Scan ID Player
                          </h1>
                          <div>
                            {scanResult ? (
                              <div className="mx-4 my-32 text-center">
                                <div className="text-center italic">
                                  {scanResult}
                                </div>
                                {resScan === "no" && (
                                  <div aria-live="polite" aria-atomic="true">
                                    <p className="text-sm text-red-500 mt-2">
                                      {resError}
                                    </p>
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div className="mx-4 my-32">
                                <div id="reader"></div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center br-slate-100">
                        <div className="bg-white rounded-sm shadow p-8">
                          <h1 className="text-2xl font-bold mb-5">
                            Input ID Player
                          </h1>
                          <form>
                            <div className="mb-4 pt-2">
                              <input
                                type="text"
                                name="kodeScan"
                                className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                                placeholder="ID Player/Official..."
                                onChange={(e: any) => setKode(e.target.value)}
                                autoComplete="off"
                              />
                            </div>
                            {submitButton}
                          </form>
                          {resScan === "no" && (
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {resError}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  <div
                    className={
                      pemain.statusVerif === "lolos"
                        ? `text-center my-10`
                        : `hidden`
                    }
                  >
                    <button
                      className="bg-slate-700 py-2 px-10 rounded-md text-white shadow-md"
                      onClick={() => setQrMyId(true)}
                    >
                      Show QR ID
                    </button>
                  </div>
                </div>
              ) : (
                <div className="my-12">
                  <div className="flex justify-center">
                    <button
                      className={`mx-1 px-8 py-2 rounded-md ${
                        metode === "input"
                          ? `bg-slate-500 text-white`
                          : `bg-stone-100`
                      }`}
                      onClick={() => {
                        setMetode("input");
                        setResError("");
                        setResScan("");
                      }}
                    >
                      Input
                    </button>
                    <button
                      className={`mx-1 px-8 py-2 rounded-md ${
                        metode === "scan"
                          ? `bg-slate-500 text-white`
                          : `bg-stone-100`
                      }`}
                      onClick={() => {
                        setMetode("scan");
                        setResError("");
                        setResScan("");
                      }}
                    >
                      Scan
                    </button>
                  </div>
                  {metode === "scan" ? (
                    <div className="flex items-center justify-center br-slate-100">
                      <div className="bg-white rounded-sm shadow p-8">
                        <h1 className="text-2xl font-bold mb-5">
                          Scan ID Player
                        </h1>
                        <div>
                          {scanResult ? (
                            <div className="mx-4 my-32 text-center">
                              <div className="text-center italic">
                                {scanResult}
                              </div>
                              {resScan === "no" && (
                                <div aria-live="polite" aria-atomic="true">
                                  <p className="text-sm text-red-500 mt-2">
                                    {resError}
                                  </p>
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="mx-4 my-32">
                              <div id="reader"></div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center br-slate-100">
                      <div className="bg-white rounded-sm shadow p-8">
                        <h1 className="text-2xl font-bold mb-5">
                          Input ID Player
                        </h1>
                        <form>
                          <div className="mb-4 pt-2">
                            <input
                              type="text"
                              name="kodeScan"
                              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                              placeholder="ID Player/Official..."
                              onChange={(e: any) => setKode(e.target.value)}
                              autoComplete="off"
                            />
                          </div>
                          {submitButton}
                        </form>
                        {resScan === "no" && (
                          <div aria-live="polite" aria-atomic="true">
                            <p className="text-sm text-red-500 mt-2">
                              {resError}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="mx-4 mb-4">
              <div className="text-[14px]">
                <p className="font-bold">Note :</p>
                <p className="text-justify">
                  Untuk melakukan REGISTRASI PEMAIN, anda harus memiliki akun
                  ISL ID. Silahkan login akun anda atau registrasi akun jika
                  belum punya.
                </p>
              </div>
              <div className="mx-8 my-4 rounded-md text-white bg-gradient-to-l from-blue-700/90 from-10% via-sky-600/75 via-30% to-indigo-500/90 to-90% flex justify-center p-2">
                <Link href={`/login`} className="tracking-[4px]">
                  LOGIN / REGISTER
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
      <div
        className={`${
          klik ? `top-0 opacity-100` : `-top-[100%] opacity-0`
        } w-full bg-stone-500/80 fixed laptop:w-[100%] h-screen overflow-y-scroll z-50 ease-out duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%] laptop:mx-[20%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlik(!klik);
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
                  defaultValue={"single"}
                />
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">Nama Lengkap :</p>
                  <input
                    type="text"
                    name="nama"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Nama Lengkap..."
                    onChange={(e: any) => setNama(e.target.value)}
                    value={nama}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.nama}
                    </p>
                  </div>
                </div>
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">Tempat Lahir :</p>
                  <input
                    type="text"
                    name="tempatLahir"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Tempat Lahir..."
                    onChange={(e: any) => setTempatLahir(e.target.value)}
                    value={tempatLahir}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.tempatLahir}
                    </p>
                  </div>
                </div>
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">Tanggal Lahir :</p>
                  <input
                    type="date"
                    name="tanggalLahir"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Nama Lengkap..."
                    onChange={(e: any) => setTglLahir(e.target.value)}
                    value={tglLahir}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.tanggalLahir}
                    </p>
                  </div>
                </div>
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">
                    Nomor Telp/ Whatsapp :
                  </p>
                  <input
                    type="text"
                    name="noTelp"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Nomor Telp / Whatsapp..."
                    onChange={(e: any) => setNoTelp(e.target.value)}
                    value={noTelp}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.noTelp}
                    </p>
                  </div>
                </div>
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">Alamat Rumah :</p>
                  <input
                    type="text"
                    name="alamat"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Alamat..."
                    onChange={(e: any) => setAlamat(e.target.value)}
                    value={alamat}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.alamat}
                    </p>
                  </div>
                </div>
                <div
                  className={
                    myPemain?.jabatan !== "pemain" ? `hidden` : `mb-4 pt-2`
                  }
                >
                  <p className="text-xs font-bold my-2">No. Punggung :</p>
                  <input
                    type="number"
                    name="noPunggung"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Nomor Punggung..."
                    value={punggung}
                    onChange={(e) => setPunggung(e.target.value)}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.noPunggung}
                    </p>
                  </div>
                </div>
                <div
                  className={
                    myPemain?.jabatan !== "pemain" ? `hidden` : `mb-4 pt-2`
                  }
                >
                  <p className="text-xs font-bold my-2">Posisi Main :</p>
                  <select className="py-2 px-6 bg-stone-100" name="posMain">
                    <option>{posisi}</option>
                    {posPemain.map((jab) => (
                      <option value={jab.title} key={jab.id}>
                        {jab.title.toUpperCase()}
                      </option>
                    ))}
                  </select>
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.posMain}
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
                <div
                  className={
                    myPemain?.jabatan !== "pemain" ? `hidden` : `mb-4 pt-2`
                  }
                >
                  <p className="text-xs font-bold my-2">Kartu Pelajar :</p>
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
                <div
                  className={
                    myPemain?.jabatan !== "pemain" ? `hidden` : `mb-4 pt-2`
                  }
                >
                  <p className="text-xs font-bold my-2">Surat Statement :</p>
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
                {/* {gagal !== "" ? (
                        <p className="text-sm text-red-500 mt-2">
                          Data Pemain Belum Memiliki Akun. Silahkan buat akun
                          masing-masing pemain.
                        </p>
                      ) : (
                        <></>
                      )} */}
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
          klikOff ? `top-0 opacity-100` : `-top-[100%] opacity-0`
        } w-full bg-stone-500/80 fixed laptop:w-[100%] h-screen overflow-y-scroll z-50 ease-out duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%] laptop:mx-[20%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlikOff(!klikOff);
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
              <form action={formActionOff} className="mx-6">
                <input
                  type="text"
                  name="metode"
                  className="hidden"
                  defaultValue={"single"}
                />
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">Nama Lengkap :</p>
                  <input
                    type="text"
                    name="nama"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Nama Lengkap..."
                    onChange={(e: any) => setNama(e.target.value)}
                    value={nama}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.nama}
                    </p>
                  </div>
                </div>
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">Tempat Lahir :</p>
                  <input
                    type="text"
                    name="tempatLahir"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Tempat Lahir..."
                    onChange={(e: any) => setTempatLahir(e.target.value)}
                    value={tempatLahir}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.tempatLahir}
                    </p>
                  </div>
                </div>
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">Tanggal Lahir :</p>
                  <input
                    type="date"
                    name="tanggalLahir"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Nama Lengkap..."
                    onChange={(e: any) => setTglLahir(e.target.value)}
                    value={tglLahir}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.tanggalLahir}
                    </p>
                  </div>
                </div>
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">
                    Nomor Telp/ Whatsapp :
                  </p>
                  <input
                    type="text"
                    name="noTelp"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Nomor Telp / Whatsapp..."
                    onChange={(e: any) => setNoTelp(e.target.value)}
                    value={noTelp}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.noTelp}
                    </p>
                  </div>
                </div>
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">Alamat Rumah :</p>
                  <input
                    type="text"
                    name="alamat"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Alamat..."
                    onChange={(e: any) => setAlamat(e.target.value)}
                    value={alamat}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.alamat}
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
          qrMyId ? `top-0 ease-out` : `-top-[100%] hidden ease-out`
        } w-full bg-stone-500/80 fixed laptop:w-[100%] h-screen overflow-y-scroll z-50 duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setQrMyId(!qrMyId);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="mt-4">
            <p className="font-bold text-xl text-center bg-stone-100 rounded-md p-2">
              MY ID {pemain?.jabatan === "pemain" ? `PEMAIN` : `OFFICIAL`}
            </p>
            <div className="flex justify-center my-10">
              <QRCodeImage data={pemain?.id || "no data"} width={200} />
            </div>
            <div className="text-center text-sm italic">
              <p>ID for player registration along the event.</p>
            </div>
            <div className="text-center my-10">
              <button
                className="bg-slate-700 py-2 px-10 rounded-md text-white shadow-md"
                onClick={() => setQrMyId(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScanPemainPage;
