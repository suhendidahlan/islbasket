"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/about/button";
import { updateData } from "./actions";
import type { aboutus } from "@prisma/client";
import { useState } from "react";
import RichTextEditor from "@/components/pageComponent/textEditor/tipTap";

interface Props {
  data: aboutus;
}
const EditAboutUs = ({ data }: Props) => {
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
    <div className="flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8 w-full">
        <h1 className="text-2xl font-bold mb-5">Edit About Us</h1>
        <form action={formAction} className="laptop:w-[70%]">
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
              name="subTitle"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Sub-Title..."
              defaultValue={data.subTitle}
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
              placeholder="Content..."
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

export default EditAboutUs;
