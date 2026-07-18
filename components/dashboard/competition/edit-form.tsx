"use client";
import { updateData } from "@/components/dashboard/competition/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/competition/button";
import type { kompetisi } from "@prisma/client";

const EditForm = ({ data }: { data: kompetisi }) => {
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
        <p className="text-sm p-1">Sub Title :</p>
        <input
          type="text"
          name="subTitle"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Sub-Title..."
          defaultValue={data.subTitle}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.subTitle}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Description :</p>
        <input
          type="text"
          name="deskripsi"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Deskripsi..."
          defaultValue={data.deskripsi}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.deskripsi}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Logo :</p>
        <input
          type="file"
          name="logo"
          className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.logo}</p>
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
        <p className="text-sm p-1">Poster isActive :</p>
        <select
          name="isActivePoster"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.isActivePoster}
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
