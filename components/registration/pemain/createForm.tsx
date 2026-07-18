"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/teams/actions";
import { SubmitButton } from "@/components/dashboard/teams/button";
import { nomorTanding } from "@prisma/client";

const CreateForm = ({
  noTanding,
  kompetisi,
  regional,
}: {
  noTanding: nomorTanding;
  kompetisi: any;
  regional: any;
}) => {
  const [state, formAction] = useFormState(storeData, null);
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">Upload Logo</h1>
        <form action={formAction}>
          <div className="mb-4 pt-2">
            <select
              name="idKompetisi"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              <option value={noTanding.idKompetisi}>{kompetisi.title}</option>
            </select>
          </div>
          <div className="mb-4 pt-2">
            <select
              name="idRegional"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              <option value={noTanding.idRegional}>{regional.title}</option>
            </select>
          </div>
          <div className="mb-4 pt-2">
            <select
              name="idNomorTanding"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              <option value={noTanding.id}>{noTanding.title}</option>
            </select>
          </div>
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="nomorTanding"
              className="hidden"
              value={noTanding.title}
            />
          </div>
          <div className="mb-4 pt-2">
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
            <input
              type="text"
              name="namaSekolah"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Nama Sekolah..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.namaSekolah}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="namaTim"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Nama Tim..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.namaSekolah}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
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

export default CreateForm;
