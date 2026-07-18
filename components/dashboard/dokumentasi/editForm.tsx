"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/teams/button";
import type { vendorDok } from "@prisma/client";
import { updateDataVendor } from "./actions";

const EditFormVendor = ({ data }: { data: vendorDok }) => {
  const [state, formAction] = useFormState(
    updateDataVendor.bind(null, data.id),
    null,
  );
  return (
    <form action={formAction}>
      <input
        type="text"
        name="idKompetisi"
        className="hidden"
        defaultValue={data.idKompetisi}
      />
      <input
        type="text"
        name="idRegional"
        className="hidden"
        defaultValue={data.idRegional}
      />
      <div className="mb-4 pt-2">
        <p className="text-xs font-bold mb-1">Kode Akses / Password :</p>
        <input
          type="text"
          name="kodeAkses"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Kode Akses..."
          defaultValue={data.kodeAkses}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.kodeAkses}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-xs font-bold mb-1">Nama Vendor :</p>
        <input
          type="text"
          name="namaVendor"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Nama Vendor..."
          defaultValue={data.namaVendor}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">
            {state?.error?.namaVendor}
          </p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-xs font-bold mb-1">Logo Vendor :</p>
        <input
          type="file"
          name="logo"
          className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.logo}</p>
        </div>
      </div>
      <div className="mb-4 pt-4">
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditFormVendor;
