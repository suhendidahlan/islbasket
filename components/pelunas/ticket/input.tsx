"use client";
import React from "react";
import { useFormState } from "react-dom";
import { scanLunasTiket } from "../actions";
import { ScanLunasRegisButton } from "../button";

interface Props {
  user: any;
}

const TiketInputPelunas = ({ user }: Props) => {
  const [state, formAction] = useFormState(scanLunasTiket, null);

  return (
    <div>
      <form
        action={formAction}
        className={state?.message === "success" ? `hidden` : ``}
      >
        <div className="mb-4 pt-2">
          <input
            type="text"
            name="idTransaksi"
            className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            placeholder="ID Transaksi..."
          />
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">
              {state?.error?.idTransaksi}
            </p>
          </div>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.message}</p>
        </div>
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
          defaultValue="input"
        />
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
  );
};

export default TiketInputPelunas;
