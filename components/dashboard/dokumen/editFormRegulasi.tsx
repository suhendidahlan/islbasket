"use client";
import { updateData } from "@/components/dashboard/dokumen/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/dokumen/button";
import type { artikel, dokumen } from "@prisma/client";
import RichTextEditor from "@/components/pageComponent/textEditor/tipTap";
import { useState } from "react";

const EditFormRegulasi = ({ data }: { data: dokumen }) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null
  );
  const [post, setPost] = useState(data.isi);

  const onChange = (content: string) => {
    setPost(content);
    console.log(content);
  };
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
        <p className="text-sm p-1">Gambar :</p>
        <input
          type="file"
          name="gambar"
          className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.gambar}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">File PDF :</p>
        <input
          type="file"
          name="filePdf"
          className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.filePdf}</p>
        </div>
      </div>
      <input type="text" name="isi" className="hidden" value={post} />
      <input type="text" name="kategori" className="hidden" value="regulasi" />
      <RichTextEditor content={post} onChange={onChange} />
      <div className="mb-4 pt-4">
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditFormRegulasi;
