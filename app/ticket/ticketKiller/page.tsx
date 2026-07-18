"use client";
import React, { useEffect, useState } from "react";
import { redirect } from "next/navigation";
import { gambar, User } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import { Html5QrcodeScanner, Html5QrcodeScanType } from "html5-qrcode";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { IoIosArrowRoundForward } from "react-icons/io";

const TiketScannerPelunasPage = () => {
  const [user, setUser] = useState<User>();
  const [akses, setAkses] = useState<boolean>(true);
  const [logo, setLogo] = useState<gambar>();
  const [kategori, setKategori] = useState("scan");

  useEffect(() => {
    if (akses == false) {
      redirect("/notFound");
    }
  }, [akses]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setUser(data.user);
          setAkses(data.akses);
          setLogo(data.logo);
        });
    };
    fetching(`/api/tickets/ticketKiller`);
  }, []);

  //scanner
  const [scanResult, setScanResult] = useState("");
  const [inputResult, setInputResult] = useState("");

  const [resume, setResume] = useState(false);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "reader",
      {
        qrbox: {
          width: 250,
          height: 250,
        },
        fps: 10,
        rememberLastUsedCamera: false,
        useBarCodeDetectorIfSupported: true,
        showZoomSliderIfSupported: true,
        defaultZoomValueIfSupported: 5,
        supportedScanTypes: [Html5QrcodeScanType.SCAN_TYPE_CAMERA],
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
    if (resume) {
      scanner.clear();
      setResume(false);
    }
  }, [resume]);

  //
  //kill
  const [resKill, setResKill] = useState("");
  useEffect(() => {
    const fetchKill = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResKill(data.res);
        });
    };
    if (scanResult !== "") {
      fetchKill(`/api/tickets/ticketKiller/kill?search=${scanResult}`);
    }
  }, [scanResult]);

  const { debounce } = useDebounce();
  const refreshScan = () => {
    setResKill("");
    setScanResult("");
    setResume(true);
  };
  const refreshInput = () => {
    setResKill("");
    setInputResult("");
    setSubmit("");
    setLoading(false);
  };
  const resDeb = debounce(refreshScan, 4000);
  const resDebInput = debounce(refreshInput, 4000);

  useEffect(() => {
    if (resKill !== "") {
      if (kategori === "scan") {
        resDeb();
      } else {
        resDebInput();
      }
    }
  }, [resKill]);

  //input
  const [submit, setSubmit] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchKill = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResKill(data.res);
        });
    };
    if (submit !== "") {
      fetchKill(`/api/tickets/ticketKiller/kill?search=${inputResult}`);
    }
  }, [submit]);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setSubmit("submit");
  };

  return (
    <div className="p-6">
      <div className="flex">
        <div className="w-[80%]">
          <Image
            src={logo?.image || "/kosong.png"}
            alt=""
            width={150}
            height={150}
            className="w-[150px]"
          />
        </div>
        {user?.role === "admin" ? (
          <div className="w-[20%]">
            <div className="bg-slate-800 text-white text-sm p-1 rounded-md text-center">
              <Link href="/dashboard/scannerTicket" className="">
                Log out
              </Link>
            </div>
          </div>
        ) : (
          <div className="w-[20%]">
            <div className="bg-slate-800 text-white text-sm p-1 rounded-md text-center">
              <Link href="/" className="">
                Log out
              </Link>
            </div>
          </div>
        )}
      </div>
      <div className="laptop:flex laptop:justify-center">
        <div className="laptop:w-[80%]">
          <div className="py-10">
            <div className="text-xl bg-stone-100 text-center p-2">
              Ticket Killer Gate
            </div>
            <div className="flex justify-between items-center mx-2 my-6">
              <div className="">
                <p className="text-xs text-slate-500 font-bold">Name :</p>
                <p className="text-sm italic">{user?.name}</p>
              </div>
            </div>
            <div className="flex justify-around items-center my-3">
              <div
                className={`${kategori === "scan" ? `bg-green-100` : ``} cursor-pointer px-10 py-2 text-center rounded-md`}
                onClick={() => {
                  setKategori("scan");
                  setResume(true);
                }}
              >
                Scan
              </div>
              <div
                className={`${kategori === "input" ? `bg-green-100` : ``} cursor-pointer px-10 py-2 text-center rounded-md`}
                onClick={() => setKategori("input")}
              >
                Input
              </div>
            </div>
            <div className={`${!user ? `hidden` : ``}`}>
              {resKill !== "" ? (
                <div className="">
                  {resKill === "success" && (
                    <div className="text-center m-10">
                      <div className="bg-green-600 text-xl text-white font-bold italic py-4">
                        Scan Berhasil.
                      </div>
                      <p className="text-sm my-4">Silahkan Masuk ke Venue.</p>
                      <div className="underline">
                        {kategori === "scan" ? (
                          <div
                            className="underline"
                            onClick={() => {
                              setResKill("");
                              setScanResult("");
                              setResume(true);
                            }}
                          >
                            Refresh
                          </div>
                        ) : (
                          <div
                            className="underline"
                            onClick={() => {
                              setResKill("");
                              setInputResult("");
                              setSubmit("");
                              setLoading(false);
                            }}
                          >
                            Refresh
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  {resKill === "off" && (
                    <div className="text-center m-10">
                      <div className="bg-red-600 text-xl text-white font-bold italic py-4">
                        Ticket Anda Tidak Aktif.
                      </div>
                      <p className="text-sm my-4">Periksa Riwayat Transaksi.</p>
                      <div className="underline">
                        {kategori === "scan" ? (
                          <div
                            className="underline"
                            onClick={() => {
                              setResKill("");
                              setScanResult("");
                              setResume(true);
                            }}
                          >
                            Refresh
                          </div>
                        ) : (
                          <div
                            className="underline"
                            onClick={() => {
                              setResKill("");
                              setInputResult("");
                              setSubmit("");
                              setLoading(false);
                            }}
                          >
                            Refresh
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  {resKill === "no ticket" && (
                    <div className="text-center m-10">
                      <div className="bg-red-600 text-xl text-white font-bold italic py-4">
                        ID Ticket Tidak Sesuai.
                      </div>
                      <p className="text-sm my-4">Periksa Ticket Anda.</p>
                      <div className="underline">
                        {kategori === "scan" ? (
                          <div
                            className="underline"
                            onClick={() => {
                              setResKill("");
                              setScanResult("");
                              setResume(true);
                            }}
                          >
                            Refresh
                          </div>
                        ) : (
                          <div
                            className="underline"
                            onClick={() => {
                              setResKill("");
                              setInputResult("");
                              setSubmit("");
                              setLoading(false);
                            }}
                          >
                            Refresh
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  {resKill === "failed" && (
                    <div className="text-center m-10">
                      <div className="bg-red-600 text-xl text-white font-bold italic py-4">
                        Scan Failed.
                      </div>
                      <p className="text-sm my-4">Periksa Jaringan.</p>
                      <div className="underline">
                        {kategori === "scan" ? (
                          <div
                            className="underline"
                            onClick={() => {
                              setResKill("");
                              setScanResult("");
                              setResume(true);
                            }}
                          >
                            Refresh
                          </div>
                        ) : (
                          <div
                            className="underline"
                            onClick={() => {
                              setResKill("");
                              setInputResult("");
                              setSubmit("");
                              setLoading(false);
                            }}
                          >
                            Refresh
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  {resKill === "no search" && (
                    <div className="text-center m-10">
                      <div className="bg-red-600 text-xl text-white font-bold italic py-4">
                        No Search ID.
                      </div>
                      <p className="text-sm my-4">Periksa scanner.</p>
                      <div className="underline">
                        {kategori === "scan" ? (
                          <div
                            className="underline"
                            onClick={() => {
                              setResKill("");
                              setScanResult("");
                              setResume(true);
                            }}
                          >
                            Refresh
                          </div>
                        ) : (
                          <div
                            className="underline"
                            onClick={() => {
                              setResKill("");
                              setInputResult("");
                              setSubmit("");
                              setLoading(false);
                            }}
                          >
                            Refresh
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="">
                  {kategori === "scan" ? (
                    <div className="">
                      {scanResult !== "" ? (
                        <div className="mx-4 my-32 text-center">
                          <p className="text-slate-500 font-bold italic">
                            Ticket ID :
                          </p>
                          <div className="font-bold underline py-2">
                            {scanResult}
                          </div>
                        </div>
                      ) : (
                        <div className="mx-4 my-32 laptop:flex laptop:justify-center">
                          <div id="reader" className="laptop:w-[350px]"></div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center my-10">
                      <form onSubmit={handleSubmit}>
                        <div className="my-8">
                          <p className="my-2 italic text-sm">
                            Input ID Transaksi :{" "}
                          </p>
                          <input
                            type="text"
                            className="border border-slate-400 rounded-md p-2 text-center"
                            onChange={(e: any) =>
                              setInputResult(e.target.value)
                            }
                          />
                        </div>
                        <div
                          className={`${inputResult === "" ? `hidden` : ``}`}
                        >
                          <button
                            onClick={() => {
                              setSubmit("submit");
                              setLoading(true);
                            }}
                            type="submit"
                            className={`text-white rounded-md px-10 py-2 ${loading ? `bg-slate-500` : `bg-slate-800`}`}
                          >
                            {loading ? `Submitting...` : `Submit`}
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TiketScannerPelunasPage;
