"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/klasemen/actions";
import { SubmitButton } from "@/components/dashboard/klasemen/button";
import { team } from "@prisma/client";

const CreateForm = ({ data, teams }: { data: any; teams: any }) => {
  const [state, formAction] = useFormState(storeData, null);
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">Upload Logo</h1>
        <form action={formAction}>
          <input
            type="text"
            name="idGroup"
            className="hidden"
            defaultValue={data?.id}
          />
          <div className="mb-4 pt-2">
            <p>Pilih Team :</p>
            <select
              name="idTeam"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              {teams.map((item: team) => (
                <option value={item.id} key={item.id}>
                  {item.namaSekolah}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4 pt-4">
            <SubmitButton label="upload" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateForm;
