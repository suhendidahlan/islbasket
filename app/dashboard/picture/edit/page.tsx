"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/competition/button";
import { useSearchParams } from "next/navigation";
import { updateDataImage } from "@/components/dashboard/picture/actions";
import { useEffect, useState } from "react";
import { gambar } from "@prisma/client";

const CreateImagePage = () => {
  const params = useSearchParams();
  const id = params.get(`id`);
  const link = params.get(`link`);
  const [gambar, setGambar] = useState<gambar>();
  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setGambar(data.gambar);
      });
  };
  const pictureId = gambar ? gambar.id : "";
  const [state, formAction] = useFormState(
    updateDataImage.bind(null, pictureId),
    null
  );

  useEffect(() => {
    fetching(`/api/content/picture?id=${id}`);
  }, []);
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">Edit Image</h1>
        <form action={formAction}>
          <input
            type="text"
            name="link"
            className="hidden"
            defaultValue={link ? link : "no data"}
          />
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Logo :</p>
            <input
              type="file"
              name="image"
              className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.image}</p>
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

export default CreateImagePage;
