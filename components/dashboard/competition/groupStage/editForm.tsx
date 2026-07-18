"use client";
import { updateData } from "@/components/dashboard/competition/groupStage/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/competition/groupStage/button";
import type { babak, groupStage } from "@prisma/client";

const EditForm = ({ data }: { data: groupStage }) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null
  );
  return (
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
        defaultValue={data.idBabak}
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
      <div className="mb-4 pt-4">
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditForm;
