"use client";
import { updateData } from "@/components/dashboard/competition/venue/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/competition/venue/button";
import type { venue } from "@prisma/client";

const EditForm = ({ data }: { data: venue }) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null
  );
  return (
    <form action={formAction}>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Nama Venue :</p>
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
        <p className="text-sm p-1">Alamat :</p>
        <input
          type="text"
          name="alamat"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Alamat..."
          defaultValue={data.alamat}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.alamat}</p>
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
          <p className="text-sm text-red-500 mt-2">{state?.error?.gambar1}</p>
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
          <p className="text-sm text-red-500 mt-2">{state?.error?.gambar2}</p>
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
          <p className="text-sm text-red-500 mt-2">{state?.error?.gambar3}</p>
        </div>
      </div>
      <div className="mb-4 pt-4">
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditForm;
