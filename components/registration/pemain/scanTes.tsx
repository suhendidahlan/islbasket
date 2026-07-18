"use client";
import { useEffect, useState } from "react";
import React from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import { useFormState } from "react-dom";
import { scanPemain } from "./actions";
import { SubmitButton } from "./button";

const ScanPemainTes = ({ idUser }: { idUser: string }) => {
  const [state, formAction] = useFormState(scanPemain, null);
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
        rememberLastUsedCamera: true,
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
              name="userId"
              className="hidden"
              value={idUser}
            />
            <input
              type="text"
              name="kodeScan"
              className="hidden"
              value={scanResult}
            />
            <div className="font-bold underline py-2">{scanResult}</div>
            <SubmitButton label="submit" />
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

export default ScanPemainTes;
