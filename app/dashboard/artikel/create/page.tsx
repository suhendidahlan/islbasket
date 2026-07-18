"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/artikel/actions";
import { SubmitButton } from "@/components/dashboard/artikel/button";
import RichTextEditor from "@/components/pageComponent/textEditor/tipTap";
import { useState } from "react";

const CreateArtikel = () => {
  const [state, formAction] = useFormState(storeData, null);
  const [post, setPost] = useState("");

  const onChange = (content: string) => {
    setPost(content);
  };
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8 w-full">
        <h1 className="text-2xl font-bold mb-5">Create Article</h1>
        <form action={formAction} className="laptop:w-[70%]">
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Tema :</p>
            <input
              type="text"
              name="tema"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Tema..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.tema}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Judul :</p>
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
            <p className="text-sm p-1">Sub-judul :</p>
            <input
              type="text"
              name="subTitle"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Sub-Title..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.subTitle}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="isi"
              className="hidden"
              placeholder="Isi..."
              value={post}
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.isi}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Penulis :</p>
            <input
              type="text"
              name="penulis"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Penulis..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.penulis}
              </p>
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
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.gambar}
              </p>
            </div>
          </div>
          <p className="text-sm p-1">Text :</p>
          <RichTextEditor content={post} onChange={onChange} />
          <div className="mb-4 pt-4">
            <SubmitButton label="upload" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateArtikel;
