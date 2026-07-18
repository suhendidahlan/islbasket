"use client";
import { useEffect, useState } from "react";
import React from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import { useFormState } from "react-dom";
import { User } from "@prisma/client";
import { scanLunasTiket } from "../actions";
import { ScanLunasRegisButton } from "../button";

interface Props {
  user: any;
}

const TiketScannerPelunas = ({ user }: Props) => {
  const [state, formAction] = useFormState(scanLunasTiket, null);
  const [scanResult, setScanResult] = useState(null);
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
      console.warn(err);
    }
  }, []);

  return (
    <div>
      {scanResult ? (
        <div className="mx-4 my-32 text-center">
          <p className="text-slate-500 font-bold italic">Ticket ID :</p>
          <form
            action={formAction}
            className={state?.message === "success" ? `hidden` : ``}
          >
            <input
              type="text"
              name="idTransaksi"
              className="hidden"
              value={scanResult}
            />
            <input
              type="text"
              name="idUser"
              className="hidden"
              defaultValue={user?.email}
            />
            <input
              type="text"
              name="kategori"
              className="hidden"
              defaultValue="scan"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.message}</p>
            </div>
            <div className="font-bold underline py-2">{scanResult}</div>
            <ScanLunasRegisButton label="scan" />
          </form>
          <div aria-live="polite" aria-atomic="true">
            {state?.message === "success" && (
              <div className="">
                <p className="text-sm text-green-600 mt-2">
                  Data Berhasil Tersimpan. Silahkan Klik Refresh.
                </p>
                <button className="bg-slate-200 p-1 rounded-sm mt-2">
                  <a href="">Refresh</a>
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="mx-4 my-32">
          <div id="reader"></div>
        </div>
      )}
    </div>
  );
};

export default TiketScannerPelunas;
