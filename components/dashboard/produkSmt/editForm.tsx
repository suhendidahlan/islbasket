"use client";
import { updateData } from "@/components/dashboard/produkSmt/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/produkSmt/button";
import type { kategoriProdukSmt } from "@prisma/client";

const EditForm = ({ data }: { data: kategoriProdukSmt }) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null
  );
  return (
    <form action={formAction}>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Title :</p>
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
        <p className="text-sm p-1">Description :</p>
        <input
          type="text"
          name="deskripsi"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Deskripsi..."
          defaultValue={data.deskripsi}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.deskripsi}</p>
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
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Gambar :</p>
        <input
          type="file"
          name="gambar"
          className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.gambar}</p>
        </div>
      </div>
      <div className="mb-4 pt-4">
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditForm;
