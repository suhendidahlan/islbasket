"use client";
import { updateData } from "@/components/dashboard/competition/knockOut/teams/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/competition/knockOut/teams/button";
import type { gugurTeam, team } from "@prisma/client";

const EditForm = ({ data, teams }: { data: gugurTeam; teams: any }) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null
  );
  return (
    <form action={formAction}>
      <input
        type="text"
        name="idKnockOut"
        className="hidden"
        defaultValue={data.idKnockOut}
      />
      <div className="mb-4 pt-2">
        <p className="text-xs font-bold my-1">Tim Sekolah :</p>
        <select name="idTeam" className="p-2" defaultValue={data.idTeam}>
          {teams.map((item: team) => (
            <option value={item.id} key={item.id}>
              {item.namaSekolah}
            </option>
          ))}
        </select>
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.idTeam}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-xs font-bold my-1">Status Game :</p>
        <select name="stats" className="p-2">
          <option value="belum">Belum</option>
          <option value="sudah">Sudah</option>
        </select>
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.stats}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-xs font-bold my-1">Title :</p>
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
        <p className="text-xs font-bold my-1">Hari, Tanggal :</p>
        <input
          type="text"
          name="tanggal"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Tanggal..."
          defaultValue={data.tanggal}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.tanggal}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-xs font-bold my-1">Pukul :</p>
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
        <p className="text-xs font-bold my-1">Venue :</p>
        <input
          type="text"
          name="venue"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Venue..."
          defaultValue={data.venue}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.venue}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-xs font-bold my-1">Head :</p>
        <select name="head" className="" defaultValue={data.head}>
          <option value="off">off</option>
          <option value="on">on</option>
        </select>
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.head}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-xs font-bold my-1">Status :</p>
        <select name="status" className="" defaultValue={data.head}>
          <option value="bye">bye</option>
          <option value="home">home</option>
          <option value="away">away</option>
          <option value="-">Netral</option>
        </select>
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.status}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-xs font-bold my-1">Win/Lose :</p>
        <select name="win" className="" defaultValue={data.win}>
          <option value="win">Winner</option>
          <option value="lose">Lose</option>
          <option value="-">Netral</option>
        </select>
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.win}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-xs font-bold my-1">Score :</p>
        <input
          type="text"
          name="score"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Score..."
          defaultValue={data.score}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.score}</p>
        </div>
      </div>
      <div className="mb-4 pt-4">
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditForm;
