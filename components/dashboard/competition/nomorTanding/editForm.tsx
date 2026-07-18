"use client";
import { updateData } from "@/components/dashboard/competition/nomorTanding/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/competition/nomorTanding/button";
import type { nomorTanding } from "@prisma/client";

const EditForm = ({ data }: { data: nomorTanding }) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null,
  );
  return (
    <form action={formAction}>
      <div className="mb-4 pt-2">
        <input
          type="text"
          name="title"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Title..."
          defaultValue={data.title}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.title}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Warna :</p>
        <select name="warna" defaultValue={data.warna}>
          <option value="red-500">Merah</option>
          <option value="blue-500">Biru</option>
          <option value="green-500">Hijau</option>
        </select>
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.warna}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Text Color :</p>
        <select name="textColor" defaultValue={data.textColor}>
          <option value="text-black">Black</option>
          <option value="text-white">White</option>
        </select>
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.textColor}</p>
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
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditForm;
