"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/competition/button";
import { useSearchParams } from "next/navigation";
import { storeDataJabatan } from "@/components/dashboard/jabatan/actions";

const CreateImagePage = () => {
  const [state, formAction] = useFormState(storeDataJabatan, null);
  const params = useSearchParams();
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Create Kategori
        </h1>
        <form action={formAction}>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Kategori :</p>
            <select name="kategori" id="">
              <option value="pemain">Pemain</option>
              <option value="official">Official</option>
              <option value="referee">Referee</option>
              <option value="supporter">Supporter</option>
              <option value="volunteer">Volunteer</option>
              <option value="dance">Dance</option>
            </select>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.kategori}
              </p>
            </div>
          </div>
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
          <div className="mb-4 pt-4">
            <SubmitButton label="upload" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateImagePage;
