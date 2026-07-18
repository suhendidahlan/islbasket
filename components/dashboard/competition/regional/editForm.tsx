"use client";
import { updateData } from "@/components/dashboard/competition/regional/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/competition/regional/button";
import type { kategoriRegional } from "@prisma/client";

const EditForm = ({ data }: { data: kategoriRegional }) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null,
  );
  return (
    <form action={formAction}>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Title :</p>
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
        <p className="text-sm p-1">Poster :</p>
        <input
          type="file"
          name="poster"
          className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.poster}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">isActive :</p>
        <select
          name="isActive"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.isActive === true ? "on" : "off"}
        >
          <option value="off">OFF</option>
          <option value="on">ON</option>
        </select>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">is Vote :</p>
        <select
          name="isVote"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.isVote === true ? "on" : "off"}
        >
          <option value="off">OFF</option>
          <option value="on">ON</option>
        </select>
      </div>
      <div className="mb-4 pt-4">
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditForm;
