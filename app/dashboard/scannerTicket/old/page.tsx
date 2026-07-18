"use client";
import { useEffect, useRef, useState } from "react";
import React from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import { useFormState } from "react-dom";
import { scanTicketGate } from "@/components/scan/actions";
import { SubmitButton } from "@/components/scan/button";
import { User } from "@prisma/client";
import { useRouter } from "next/navigation";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";

const QrReader = () => {
  const params = useRouter();
  const [user, setUser] = useState<User>();
  const [akses, setAkses] = useState<boolean>(true);
  const [state, formAction] = useFormState(scanTicketGate, null);
  const [scanResult, setScanResult] = useState("");

  if (akses == false) {
    params.push("/notFound");
  }
  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setUser(data.user);
        setAkses(data.akses);
      });
  };

  useEffect(() => {
    fetching(`/api/dashboard`);
  }, []);

  const [resume, setResume] = useState(false);

  useEffect(() => {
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
    if (resume) {
      scanner.clear();
      setResume(false);
    }
  }, [resume]);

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
      fetchKill(`/api/scan/killTicket?search=${scanResult}`);
    }
  }, [scanResult]);

  const { debounce } = useDebounce();
  const refreshScan = () => {
    setResKill("");
    setScanResult("");
    setResume(true);
  };
  const resDeb = debounce(refreshScan, 4000);

  useEffect(() => {
    if (resKill !== "") {
      resDeb();
    }
  }, [resKill]);

  return (
    <div>
      <div className="font-bold border-b p-2">Gate Scanner for Ticket</div>
      {resKill !== "" ? (
        <div className="">
          {resKill === "success" && (
            <div className="text-center m-10">
              <div className="bg-green-600 text-xl text-white font-bold italic py-4">
                Scan Berhasil.
              </div>
              <p className="text-sm my-4">Silahkan masuk arena pertandingan.</p>
              <div className="underline">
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
              </div>
            </div>
          )}
          {resKill === "off" && (
            <div className="text-center m-10">
              <div className="bg-red-600 text-xl text-white font-bold italic py-4">
                Scan Gagal. Tiket Anda Tidak Aktif.
              </div>
              <p className="text-sm my-4">Periksa status ticket.</p>
              <div className="underline">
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
              </div>
            </div>
          )}
          {resKill === "failed" && (
            <div className="text-center m-10">
              <div className="bg-red-600 text-xl text-white font-bold italic py-4">
                Scan Failed.
              </div>
              <p className="text-sm my-4">Cek Jaringan.</p>
              <div className="underline">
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
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="">
          {scanResult !== "" ? (
            <div className="mx-4 my-32 text-center">
              <p className="text-slate-500 font-bold italic">Ticket ID :</p>
              {/* <form action={formAction}>
                <input
                  type="text"
                  name="id_ticket"
                  className="hidden"
                  value={scanResult}
                  onChange={(e: any) => setScanResult(e.target.value)}
                />
                
                <SubmitButton label="submit" />
              </form> */}
              <div className="font-bold underline py-2">{scanResult}</div>
            </div>
          ) : (
            <div className="mx-4 my-32">
              <div id="reader"></div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default QrReader;
