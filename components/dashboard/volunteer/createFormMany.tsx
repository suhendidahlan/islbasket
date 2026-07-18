"use client";
import { useFormState } from "react-dom";
import { storeDataMany } from "@/components/dashboard/volunteer/actions";
import { SubmitButton } from "@/components/dashboard/pemain/button";
import { jabatan } from "@prisma/client";
import { useEffect, useState } from "react";

const CreateFormMany = ({ idRegional }: { idRegional: string }) => {
  const [state, formAction] = useFormState(storeDataMany, null);
  const [jabatan, setJabatan] = useState<jabatan[]>([]);
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setJabatan(data.jabatan);
        });
    };
    fetching(`/api/dashboard/jabatan/kategori?search=volunteer`);
  }, []);
  return (
    <div className="m-2">
      <form action={formAction}>
        <input
          type="text"
          name="idRegional"
          className="hidden"
          defaultValue={idRegional}
        />
        <div className="flex items-center text-sm justify-around">
          <div className="p-1">
            <select
              name="jabatan"
              className="p-1 rounded-sm border border-gray-400 w-full"
            >
              {jabatan.map((jab) => (
                <option value={jab.title} key={jab.id}>
                  {jab.title.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
          <div className="p-1">
            <input
              type="number"
              name="jumlah"
              className="p-1 bg-stone-100 rounded-md"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500">{state?.error?.jumlah}</p>
            </div>
          </div>
        </div>

        <div className="mb-4 pt-4">
          <SubmitButton label="upload" />
        </div>
      </form>
    </div>
  );
};

export default CreateFormMany;
