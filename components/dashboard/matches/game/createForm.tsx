"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/matches/game/actions";
import { SubmitButton } from "@/components/dashboard/matches/game/button";
import { babak, hariKe, nomorTanding, team, venue } from "@prisma/client";

const CreateForm = ({
  data,
  hari,
  venue,
  babak,
  team,
}: {
  data: nomorTanding;
  hari: any;
  venue: any;
  babak: any;
  team: any;
}) => {
  const [state, formAction] = useFormState(storeData, null);
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">Upload Logo</h1>
        <form action={formAction}>
          <input
            type="text"
            name="idKompetisi"
            className="hidden"
            defaultValue={data.idKompetisi}
          />
          <input
            type="text"
            name="idRegional"
            className="hidden"
            defaultValue={data.idRegional}
          />
          <input
            type="text"
            name="idNomorTanding"
            className="hidden"
            defaultValue={data.id}
          />
          <div className="mb-4 pt-2">
            <select
              name="idHari"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              {hari.map((item: hariKe) => (
                <option value={item.id} key={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4 pt-2">
            <select
              name="idBabak"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              {babak.map((item: babak) => (
                <option value={item.id} key={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4 pt-2">
            <select
              name="idVenue"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              {venue.map((item: venue) => (
                <option value={item.id} key={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>
          {/* <div className="mb-4 pt-2">
            <input
              type="text"
              name="tanggal"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.tanggal}
              </p>
            </div>
          </div> */}
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="pukul"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Pukul..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.pukul}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p>Team A</p>
            <select
              name="idTeamA"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              {team.map((item: team) => (
                <option value={item.id} key={item.id}>
                  {item.namaSekolah}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4 pt-2">
            <p>Team B</p>
            <select
              name="idTeamB"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              {team.map((item: team) => (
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
