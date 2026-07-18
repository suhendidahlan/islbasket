"use client";
import { updateData } from "@/components/dashboard/klasemen/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/klasemen/button";
import type { klasemen } from "@prisma/client";

const EditForm = ({ data }: { data: klasemen }) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null
  );
  return (
    <form action={formAction}>
      <div className="flex justify-around items-center">
        <input
          type="text"
          name="main"
          className="w-1/5 border rounded-md p-1 m-1 text-center"
          defaultValue={data.main}
        />
        <input
          type="text"
          name="golMasuk"
          className="w-1/5 border rounded-md p-1 m-1 text-center"
          defaultValue={data.golMasuk}
        />
        <input
          type="text"
          name="golBobol"
          className="w-1/5 border rounded-md p-1 m-1 text-center"
          defaultValue={data.golBobol}
        />
        <input
          type="text"
          name="poin"
          className="w-1/5 border rounded-md p-1 m-1 text-center font-bold"
          defaultValue={data.poin}
        />
        <input
          type="text"
          name="akumulasiKartu"
          className="w-1/5 border rounded-md p-1 m-1 text-center"
          defaultValue={data.akumulasiKartu}
        />
        <div className="mb-4 pt-2">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.message}</p>
          </div>
        </div>
        <div className="">
          <SubmitButton label="update" />
        </div>
      </div>
    </form>
  );
};

export default EditForm;
