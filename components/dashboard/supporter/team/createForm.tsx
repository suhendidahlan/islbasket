"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/supporter/team/actions";
import { SubmitButton } from "@/components/dashboard/supporter/team/button";
import { babakSup } from "@prisma/client";

const CreateForm = ({ data }: { data: babakSup }) => {
  const [state, formAction] = useFormState(storeData, null);
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">Upload Logo</h1>
        <form action={formAction}>
          <input
            type="text"
            name="idKompetisi"
            className="hidden"
            value={data.idKompetisi}
          />
          <input
            type="text"
            name="idBabak"
            className="hidden"
            value={data.id}
          />
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="namaTim"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Nama Tim Suporter..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.namaTim}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="sekolah"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Asal Sekolah..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.sekolah}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="kode"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Kode Akses..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.kode}</p>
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
          <div className="mb-4 pt-2">
            <input
              type="file"
              name="gambar"
              className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.gambar}
              </p>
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
