"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/registration/booking/actions";
import { SubmitButton } from "@/components/registration/booking/button";
import { nomorTanding, team, timUndangan } from "@prisma/client";
import Link from "next/link";

const CreateForm = ({
  data,
  noTanding,
}: {
  data: team[];
  noTanding: nomorTanding;
}) => {
  const [state, formAction] = useFormState(storeData, null);
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="m-4">
        <h1 className="text-2xl font-bold mb-2 text-center">
          Form Registration
        </h1>
        <p className="text-center text-xs mx-4 text-slate-500 mb-4">
          Silahkan isi data diri anda. Form ini khusus untuk tim undangan
          peserta. Bagi tim yang belum terundang, silahkan klik link di bawah
          untuk masuk ke form berikutnya.
        </p>
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.message}</p>
        </div>
        <form action={formAction} className="mx-6">
          <input
            type="text"
            name="idNomorTanding"
            className="hidden"
            value={noTanding.id}
          />
          <input
            type="text"
            name="statusUndangan"
            className="hidden"
            value={"undangan"}
          />
          <div className="mb-4">
            <p className="text-xs font-bold my-2">Nomor Tanding :</p>
            <p
              className={`p-2 ${noTanding.warna} ${noTanding.textColor} rounded-md text-sm font-bold`}
            >
              {noTanding.title}
            </p>
          </div>
          <div className="mb-4">
            <p className="text-xs font-bold my-2">Pilih Tim Anda :</p>
            <select
              name="idTeamUndangan"
              className="py-2 px-8 rounded-md text-sm"
            >
              {data.map((item: team) => (
                <option value={item.id} className="text-sm" key={item.id}>
                  {item.namaSekolah}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-xs font-bold my-2">Nama Lengkap :</p>
            <input
              type="text"
              name="nama"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Nama Lengkap..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.nama}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-xs font-bold my-2">Nomor Telp/ Whatsapp :</p>
            <input
              type="text"
              name="noTelp"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Nomor Telp / Whatsapp..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.noTelp}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-xs font-bold my-2">Jabatan :</p>
            <input
              type="text"
              name="jabatan"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Jabatan..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.jabatan}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-4">
            <SubmitButton label="upload" />
          </div>
        </form>
        <p className="text-center text-xs mx-4 mt-6">
          Tidak termasuk list team undangan? Silahkan klik link di bawah ini
          untuk mengajukan undangan.
        </p>
        <div className="text-sm font-bold underline text-center mt-4">
          <Link href={`/registration/booking/non/${noTanding.idRegional}`}>
            Ajukan Undangan
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CreateForm;
