"use client";
import { updateData } from "@/components/dashboard/teams/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/teams/button";
import type { team } from "@prisma/client";

const EditForm = ({
  data,
  noTanding,
  kompetisi,
  regional,
}: {
  data: team;
  noTanding: any;
  kompetisi: any;
  regional: any;
}) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null,
  );
  return (
    <form action={formAction}>
      <div className="mb-4 pt-2">
        <select
          name="idKompetisi"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.idKompetisi}
        >
          <option value={data.idKompetisi}>{kompetisi.title}</option>
        </select>
      </div>
      <div className="mb-4 pt-2">
        <select
          name="idRegional"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.idRegional}
        >
          <option value={data.idRegional}>{regional.title}</option>
        </select>
      </div>
      <div className="mb-4 pt-2">
        <select
          name="idNomorTanding"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.idNomorTanding}
        >
          <option value={data.idNomorTanding}>{noTanding.title}</option>
        </select>
      </div>
      <div className="mb-4 pt-2">
        <input
          type="text"
          name="nomorTanding"
          className="hidden"
          placeholder="Kode Akses..."
          defaultValue={data.nomorTanding}
        />
      </div>
      <div className="mb-4 pt-2">
        <input
          type="text"
          name="kodeAkses"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Kode Akses..."
          defaultValue={data.kodeAkses}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.kodeAkses}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <input
          type="text"
          name="namaSekolah"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Nama Sekolah..."
          defaultValue={data.namaSekolah}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">
            {state?.error?.namaSekolah}
          </p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <input
          type="text"
          name="namaTim"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Nama Tim..."
          defaultValue={data.namaTim || ""}
        />
      </div>
      <div className="mb-4 pt-2">
        <input
          type="file"
          name="logo"
          className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.logo}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <input
          type="text"
          name="alamat"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Alamat Sekolah..."
          defaultValue={data.alamat || ""}
        />
      </div>
      <div className="mb-4 pt-2">
        <input
          type="file"
          name="suratPengantar"
          className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">
            {state?.error?.suratPengantar}
          </p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <input
          type="number"
          name="admJumlah"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Jumlah Administrasi..."
          defaultValue={data.admJumlah}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.admJumlah}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <input
          type="number"
          name="bayarJumlah"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Bayar..."
          defaultValue={data.bayarJumlah}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">
            {state?.error?.bayarJumlah}
          </p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <select
          name="statusBayar"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.statusBayar}
        >
          <option value="Belum Lunas">Belum Lunas</option>
          <option value="Lunas">Lunas</option>
        </select>
      </div>
      <div className="mb-4 pt-2">
        <input
          type="file"
          name="suratIjin"
          className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.suratIjin}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <input
          type="file"
          name="jersey"
          className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.jersey}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <select
          name="statusVerif"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.statusVerif}
        >
          <option value="Belum Terverifikasi">Belum Terverifikasi</option>
          <option value="Terverifikasi">Terverifikasi</option>
        </select>
      </div>

      <div className="mb-4 pt-4">
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditForm;
