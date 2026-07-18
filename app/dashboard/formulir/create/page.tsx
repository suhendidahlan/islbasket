"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/dokumen/actions";
import { SubmitButton } from "@/components/dashboard/dokumen/button";
import { useState } from "react";
import RichTextEditor from "@/components/pageComponent/textEditor/tipTap";

const CreateFormulir = () => {
  const [state, formAction] = useFormState(storeData, null);
  const [post, setPost] = useState("");

  const onChange = (content: string) => {
    setPost(content);
    console.log(content);
  };
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Create Formulir
        </h1>
        <form action={formAction}>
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
            <p className="text-sm p-1">Sub Title :</p>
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
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">File PDF :</p>
            <input
              type="file"
              name="filePdf"
              className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.filePdf}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">File PDF :</p>
            <select name="kategori">
              <option value="formulir">Formulir</option>
              <option value="contohFileRegis">Contoh File Regis</option>
            </select>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.kategori}
              </p>
            </div>
          </div>
          <input type="text" name="isi" className="hidden" value={post} />
          <RichTextEditor content={post} onChange={onChange} />
          <div className="mb-4 pt-4">
            <SubmitButton label="upload" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateFormulir;
