"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/pemain/button";
import { nilaiSup } from "@prisma/client";
import { storeDataManySup } from "./actions";

const CreateFormManySup = ({ team }: { team: nilaiSup }) => {
  const [state, formAction] = useFormState(storeDataManySup, null);
  return (
    <div className="m-2">
      <form action={formAction}>
        <input
          type="text"
          name="idTeam"
          className="hidden"
          defaultValue={team.id}
        />
        <div className="flex items-center text-sm justify-around">
          <div className="p-1">
            <select
              name="jabatan"
              className="p-1 rounded-sm border border-gray-400 w-full"
            >
              <option value="ketua">Ketua</option>
              <option value="wakil">Wakil Ketua</option>
              <option value="tiket">PIC Tiket</option>
            </select>
          </div>
          <div className="p-1">
            <input
              type="number"
              name="jumlah"
              className="p-1 bg-stone-100 rounded-md"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500">{state?.error?.jumlah}</p>
            </div>
          </div>
        </div>

        <div className="mb-4 pt-4">
          <SubmitButton label="upload" />
        </div>
      </form>
    </div>
  );
};

export default CreateFormManySup;
