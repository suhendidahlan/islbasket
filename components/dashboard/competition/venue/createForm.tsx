"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/competition/venue/actions";
import { SubmitButton } from "@/components/dashboard/competition/venue/button";

const CreateForm = ({ regional }: { regional: any }) => {
  const [state, formAction] = useFormState(storeData, null);
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="">
        <h1 className="text-2xl font-bold mb-5">Create Venue</h1>
        <form action={formAction}>
          <input
            type="text"
            name="idKompetisi"
            className="hidden"
            placeholder="Title..."
            defaultValue={regional.idKompetisi}
          />
          <input
            type="text"
            name="idRegional"
            className="hidden"
            placeholder="Title..."
            defaultValue={regional.id}
          />
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="title"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Title..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.title}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="alamat"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Alamat..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.alamat}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Gambar 1 :</p>
            <input
              type="file"
              name="gambar1"
              className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.gambar1}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Gambar 2 :</p>
            <input
              type="file"
              name="gambar2"
              className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.gambar2}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Gambar 3 :</p>
            <input
              type="file"
              name="gambar3"
              className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.gambar3}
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
