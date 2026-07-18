"use client";
import React from "react";
import { useFormState } from "react-dom";
import { scanLunasRegis } from "../actions";
import { ScanLunasRegisButton } from "../button";

interface Props {
  user: any;
}

const RegisInput = ({ user }: Props) => {
  const [state, formAction] = useFormState(scanLunasRegis, null);

  return (
    <div>
      <form action={formAction}>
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
    </div>
  );
};

export default RegisInput;
