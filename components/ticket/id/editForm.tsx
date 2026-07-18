"use client";
import { updateData } from "@/components/dashboard/ticket/kategori/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/ticket/kategori/button";
import type { kategoriTiket } from "@prisma/client";

const EditForm = ({ data }: { data: kategoriTiket }) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null
  );
  return (
    <form action={formAction}>
      <input
        type="text"
        name="idPertandingan"
        className="hidden"
        defaultValue={data.idPertandingan}
      />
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
        <input
          type="number"
          name="hargaTiketCash"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Harga Cash..."
          defaultValue={data.harga}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.harga}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p>Seat Status :</p>
        <select
          name="seatCat"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.seatCat}
        >
          <option value="on">Active</option>
          <option value="off">Off</option>
        </select>
      </div>
      <div className="mb-4 pt-4">
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditForm;
