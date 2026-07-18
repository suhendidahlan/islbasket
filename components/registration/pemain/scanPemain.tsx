"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/teams/button";
import { nomorTanding, team } from "@prisma/client";
import { scanPemain } from "./actions";

const ScanPemainForm = ({ user }: { user: any }) => {
  const [state, formAction] = useFormState(scanPemain, null);
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">Upload Logo</h1>
        <form action={formAction}>
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="userId"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              defaultValue={user.id}
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.userId}
              </p>
            </div>
            <input
              type="text"
              name="kodeScan"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Kode Akses..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.kodeScan}
              </p>
            </div>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.message}</p>
          </div>
          <div className="mb-4 pt-4">
            <SubmitButton label="upload" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default ScanPemainForm;
