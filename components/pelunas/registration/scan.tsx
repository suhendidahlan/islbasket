"use client";
import { useEffect, useState } from "react";
import React from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import { useFormState } from "react-dom";
import { User } from "@prisma/client";
import { scanLunasRegis } from "../actions";
import { ScanLunasRegisButton } from "../button";

interface Props {
  user: any;
}

const RegisScanner = ({ user }: Props) => {
  const [state, formAction] = useFormState(scanLunasRegis, null);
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
      /* verbose= */ false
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
          <form action={formAction}>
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
            <div className="font-bold underline py-2">{scanResult}</div>
            <ScanLunasRegisButton label="scan" />
          </form>
        </div>
      ) : (
        <div className="mx-4 my-32">
          <div id="reader"></div>
        </div>
      )}
    </div>
  );
};

export default RegisScanner;
