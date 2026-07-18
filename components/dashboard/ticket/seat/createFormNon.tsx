"use client";
import { useFormState } from "react-dom";
import { storeDataNonSeat } from "@/components/dashboard/ticket/seat/actions";
import { SubmitButton } from "@/components/dashboard/ticket/seat/button";
import { kategoriTiket, pertandingan } from "@prisma/client";

const CreateFormNon = ({ data }: { data: any }) => {
  const [state, formAction] = useFormState(storeDataNonSeat, null);
  return (
    <div className="bg-white rounded-sm shadow px-4 py-2">
      <form action={formAction} className="flex text-sm">
        <input
          type="text"
          name="idKategoriTiket"
          className="hidden"
          value={data.id}
        />
        <div className="m-1 w-[60%]">
          <input
            type="text"
            name="title"
            className="p-1 rounded-sm border border-gray-400 w-full"
            placeholder="Title..."
          />
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.error?.title}</p>
          </div>
        </div>
        <div className="m-1 w-[40%]">
          <input
            type="number"
            name="jumlah"
            className="p-1 rounded-sm border border-gray-400 w-full"
            placeholder="Jumlah..."
          />
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.error?.jumlah}</p>
          </div>
        </div>
        <div className="m-1">
          <SubmitButton label="upload" />
        </div>
      </form>
    </div>
  );
};

export default CreateFormNon;
