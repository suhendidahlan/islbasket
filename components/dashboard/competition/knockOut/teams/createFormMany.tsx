"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/competition/knockOut/teams/actions";
import { SubmitButton } from "@/components/dashboard/competition/knockOut/teams/button";
import { knockOut } from "@prisma/client";

const CreateForm = ({ data }: { data: knockOut }) => {
  const [state, formAction] = useFormState(storeData, null);
  return (
    <div className="">
      <form action={formAction}>
        <input
          type="text"
          name="idKnockOut"
          className="hidden"
          defaultValue={data.id}
        />
        <div className="flex items-center text-sm justify-around">
          <div className="p-1">
            <input
              type="number"
              name="jumlah"
              className="p-1 bg-stone-100 rounded-md"
              placeholder="Jumlah"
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

export default CreateForm;
