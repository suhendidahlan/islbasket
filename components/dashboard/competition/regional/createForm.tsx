"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/competition/regional/actions";
import { SubmitButton } from "@/components/dashboard/competition/regional/button";
import { kompetisi } from "@prisma/client";

const CreateForm = ({ kompetisi }: { kompetisi: any }) => {
  const [state, formAction] = useFormState(storeData, null);
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">Create Regional</h1>
        <form action={formAction}>
          <input
            type="text"
            name="idKompetisi"
            className="hidden"
            placeholder="Title..."
            defaultValue={kompetisi.id}
          />
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Title :</p>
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
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Poster :</p>
            <input
              type="file"
              name="poster"
              className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.poster}
              </p>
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
