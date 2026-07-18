"use client";
import { updateData } from "@/components/dashboard/teams/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/teams/button";
import type { team } from "@prisma/client";

const EditForm = ({ data }: { data: team }) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null,
  );
  return (
    <form action={formAction}>
      <div className="mb-4 pt-2">
        <p className="text-xs font-bold mb-1">Kode Akses / Password :</p>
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
        <p className="text-xs font-bold mb-1">Tim Sekolah :</p>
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
        <p className="text-xs font-bold mb-1">Logo Sekolah :</p>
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
        <p className="text-xs font-bold mb-1">Surat Pengantar :</p>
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
        <p className="text-xs font-bold mb-1">Jumlah Adm. Pendaftaran :</p>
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
        <p className="text-xs font-bold mb-1">Jumlah Bayar :</p>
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
        <p className="text-xs font-bold mb-1">Status Bayar :</p>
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
        <p className="text-xs font-bold mb-1">Surat Ijin Kepsek :</p>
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
        <p className="text-xs font-bold mb-1">Surat Pernyataan / Statement :</p>
        <input
          type="file"
          name="suratPernyataan"
          className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">
            {state?.error?.suratPernyataan}
          </p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-xs font-bold mb-1">Jersey Utama :</p>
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
        <p className="text-xs font-bold mb-1">Status Verifikasi :</p>
        <select
          name="statusVerif"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.statusVerif}
        >
          <option value="undangan">Undangan</option>
          <option value="Menunggu Verifikasi">
            Menunggu Verifikasi Terverifikasi
          </option>
          <option value="Verified">Terverifikasi</option>
          <option value="Unverified">Tidak Lolos</option>
        </select>
      </div>

      <div className="mb-4 pt-4">
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditForm;
