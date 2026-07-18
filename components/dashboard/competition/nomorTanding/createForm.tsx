"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/competition/nomorTanding/actions";
import { SubmitButton } from "@/components/dashboard/competition/nomorTanding/button";

const CreateForm = ({ regional }: { regional: any }) => {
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
            <p className="text-sm p-1">Title :</p>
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
            <p className="text-sm p-1">Warna Bg :</p>
            <select name="warna">
              <option value="bg-sky-500">Sky</option>
              <option value="bg-blue-500">Biru</option>
              <option value="bg-green-500">Hijau</option>
              <option value="bg-pink-500">Pink</option>
              <option value="bg-red-500">Merah</option>
              <option value="bg-stone-200">Stone</option>
            </select>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.warna}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Text Color :</p>
            <select name="textColor">
              <option value="text-black">Black</option>
              <option value="text-white">White</option>
            </select>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.textColor}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Poster Tiket :</p>
            <input
              type="file"
              name="posterTiket"
              className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.posterTiket}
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
