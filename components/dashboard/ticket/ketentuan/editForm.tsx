"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/ticket/ketentuan/button";
import { updateData } from "./actions";
import { useState } from "react";
import RichTextEditor from "@/components/pageComponent/textEditor/tipTap";

const EditFormKetentuanTiket = ({ data }: { data: any }) => {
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
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">Upload Logo</h1>
        <form action={formAction}>
          <div className="mb-4 pt-2">
            <p>Kategori :</p>
            <select
              name="kategori"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              defaultValue={data.kategori}
            >
              <option value="umum">Ketentuan Umum</option>
              <option value="tiket">Tiket Terms</option>
            </select>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.kategori}
              </p>
            </div>
          </div>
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
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="isi"
              className="hidden"
              defaultValue={data.isi}
              value={post}
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.isi}</p>
            </div>
          </div>
          <RichTextEditor content={post} onChange={onChange} />
          <div className="mb-4 pt-4">
            <SubmitButton label="upload" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditFormKetentuanTiket;
