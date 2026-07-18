"use client";
import { updateData } from "@/components/dashboard/dance/team/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/dance/team/button";
import type { teamDance } from "@prisma/client";

const EditForm = ({ data }: { data: teamDance }) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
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
        name="idBabak"
        className="hidden"
        defaultValue={data.idBabak}
      />
      <div className="mb-4 pt-2">
        <input
          type="text"
          name="namaTim"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Nama Tim Suporter..."
          defaultValue={data.namaTim}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.namaTim}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <input
          type="text"
          name="sekolah"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Asal Sekolah..."
          defaultValue={data.namaSekolah}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.sekolah}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <input
          type="text"
          name="kodeAkses"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.kodeAkses}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.kodeAkses}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Perform YT :</p>
        <input
          type="text"
          name="performYt"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.performYt || ""}
        />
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
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditForm;
