"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/competition/button";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { youtube } from "@prisma/client";
import { updateDataYoutube } from "@/components/dashboard/youtube/actions";

const EditYoutubePage = () => {
  const params = useSearchParams();
  const id = params.get(`id`);
  const link = params.get(`link`);
  const [youtube, setYoutube] = useState<youtube>();
  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setYoutube(data.youtube);
      });
  };
  const youtubeId = youtube ? youtube.id : "";
  const youtubeKode = youtube ? youtube.kode : "";
  const [state, formAction] = useFormState(
    updateDataYoutube.bind(null, youtubeId),
    null
  );

  useEffect(() => {
    fetching(`/api/content/youtube?id=${id}`);
  }, []);
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">Edit Youtube</h1>
        <form action={formAction}>
          <input
            type="text"
            name="link"
            className="hidden"
            defaultValue={link ? link : "no data"}
          />
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Source :</p>
            <input
              type="text"
              name="kode"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              defaultValue={youtubeKode}
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.kode}</p>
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

export default EditYoutubePage;
