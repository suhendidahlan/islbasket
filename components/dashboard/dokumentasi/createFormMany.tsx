"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/pemain/button";
import { vendorDok } from "@prisma/client";
import { storeDataManyPemainDok } from "./actions";

const CreateFormManyPemainDok = ({ team }: { team: vendorDok }) => {
  const [state, formAction] = useFormState(storeDataManyPemainDok, null);
  return (
    <div className="m-2">
      <form action={formAction}>
        <input
          type="text"
          name="idVendor"
          className="hidden"
          defaultValue={team.id}
        />
        <div className="flex items-center text-sm justify-around">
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

export default CreateFormManyPemainDok;
