"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/competition/button";
import { useSearchParams } from "next/navigation";
import { storeDataVendor } from "@/components/dashboard/dokumentasi/actions";

const CreateImagePage = () => {
  const [state, formAction] = useFormState(storeDataVendor, null);
  const params = useSearchParams();
  const idKompetisi = params.get(`idKompetisi`);
  const idRegional = params.get(`idRegional`);
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">Create Vendor</h1>
        <form action={formAction}>
          <input
            type="text"
            name="idKompetisi"
            className="hidden"
            defaultValue={idKompetisi || ""}
          />
          <input
            type="text"
            name="idRegional"
            className="hidden"
            defaultValue={idRegional || ""}
          />
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Nama Vendor :</p>
            <input
              type="text"
              name="namaVendor"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Nama Vendor..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.namaVendor}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Kode Akses :</p>
            <input
              type="text"
              name="kodeAkses"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Kode Akses..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.kodeAkses}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Logo :</p>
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
            <SubmitButton label="upload" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateImagePage;
