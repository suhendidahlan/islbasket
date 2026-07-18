"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/pemain/actions";
import { SubmitButton } from "@/components/dashboard/pemain/button";
import {
  kategoriRegional,
  kompetisi,
  nomorTanding,
  team,
} from "@prisma/client";

const CreateForm = ({
  team,
  kompetisi,
  regional,
  noTanding,
}: {
  team: team;
  kompetisi: kompetisi;
  regional: kategoriRegional;
  noTanding: nomorTanding;
}) => {
  const [state, formAction] = useFormState(storeData, null);
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">Upload Players</h1>
        <form action={formAction}>
          <div className="mb-4 pt-2">
            <select
              name="idKompetisi"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              <option value={team.idKompetisi}>{kompetisi.title}</option>
            </select>
          </div>
          <div className="mb-4 pt-2">
            <select
              name="idRegional"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              <option value={team.idRegional}>{regional.title}</option>
            </select>
          </div>
          <div className="mb-4 pt-2">
            <select
              name="idNomorTanding"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              <option value={team.idNomorTanding}>{noTanding.title}</option>
            </select>
          </div>
          <div className="mb-4 pt-2">
            <select
              name="idTeam"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              <option value={team.id}>{team.namaSekolah}</option>
            </select>
          </div>
          <div className="mb-4 pt-2">
            <select
              name="posisi"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              <option value="pemain">Pemain</option>
              <option value="manager">Manager</option>
              <option value="pelatih">Pelatih</option>
              <option value="asisten">Asisten Pelatih</option>
              <option value="suporter">Koordinator Suporter</option>
            </select>
          </div>
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="timSekolah"
              className="hidden"
              value={team.namaSekolah}
            />
          </div>
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="noTanding"
              className="hidden"
              value={noTanding.title}
            />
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
