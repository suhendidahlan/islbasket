"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/competition/groupStage/actions";
import { SubmitButton } from "@/components/dashboard/competition/groupStage/button";

const CreateForm = ({ data }: { data: any }) => {
  const [state, formAction] = useFormState(storeData, null);
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">Create Group</h1>
        <form action={formAction}>
          <input
            type="text"
            name="idKompetisi"
            className="hidden"
            defaultValue={data.idKompetisi}
          />
          <input
            type="text"
            name="idRegional"
            className="hidden"
            defaultValue={data.idRegional}
          />
          <input
            type="text"
            name="idNomorTanding"
            className="hidden"
            defaultValue={data.idNomorTanding}
          />
          <input
            type="text"
            name="idBabak"
            className="hidden"
            defaultValue={data.id}
          />
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="title"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Title..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.title}</p>
            </div>
          </div>
          <div className="mb-4 pt-4">
            <SubmitButton label="upload" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateForm;
