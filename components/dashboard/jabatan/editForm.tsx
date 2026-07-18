"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/competition/babak/button";
import type { jabatan } from "@prisma/client";
import { updateDataJabatan } from "./actions";

const EditForm = ({ data }: { data: jabatan }) => {
  const [state, formAction] = useFormState(
    updateDataJabatan.bind(null, data.id),
    null,
  );
  return (
    <form action={formAction}>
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
      <div className="mb-4 pt-4">
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditForm;
