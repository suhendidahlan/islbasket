"use client";
import { updateData } from "@/components/dashboard/matches/game/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/matches/game/button";
import type { pertandingan, team, venue } from "@prisma/client";

const EditForm = ({
  data,
  team,
  venue,
}: {
  data: pertandingan;
  team: any;
  venue: any;
}) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null
  );
  return (
    <form action={formAction}>
      <input
        type="text"
        name="idNomorTanding"
        className="hidden"
        defaultValue={data.idNomorTanding}
      />
      <div className="mb-4 pt-2">
        <input
          type="text"
          name="tanggal"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.tanggal}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.tanggal}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <input
          type="text"
          name="pukul"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Pukul..."
          defaultValue={data.pukul}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.pukul}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p>Venue</p>
        <select
          name="idVenue"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.idVenue}
        >
          <option selected>{data.venue}</option>
          {venue.map((item: venue) => (
            <option value={item.id} key={item.id}>
              {item.title}
            </option>
          ))}
        </select>
      </div>
      <div className="mb-4 pt-2">
        <p>Team A</p>
        <select
          name="idTeamA"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.idTeamA}
        >
          <option selected>{data.timA}</option>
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
          defaultValue={data.idTeamB}
        >
          <option selected>{data.timB}</option>
          {team.map((item: team) => (
            <option value={item.id} key={item.id}>
              {item.namaSekolah}
            </option>
          ))}
        </select>
      </div>
      <div className="mb-4 pt-2">
        <p>Tiket</p>
        <select
          name="statusTiket"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.statusTiket}
        >
          <option selected hidden>
            {data.statusTiket}
          </option>
          <option value="on">Tersedia</option>
          <option value="off">Tidak Tersedia</option>
        </select>
      </div>
      <div className="mb-4 pt-2">
        <p>Head</p>
        <select
          name="head"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={
            data.head == false || data.head == null ? "close" : "open"
          }
        >
          <option selected hidden>
            {data.head == false || data.head == null ? "Off" : "Active"}
          </option>
          <option value="open">Active</option>
          <option value="close">Off</option>
        </select>
      </div>
      <div className="mb-4 pt-4">
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditForm;
