"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/about/board/button";
import { updateData } from "./actions";
import type { boardCommittee } from "@prisma/client";

interface Props {
  data: boardCommittee;
}
const EditBoardCom = ({ data }: Props) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null
  );
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">Upload Logo</h1>
        <form action={formAction}>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Nama Lengkap :</p>
            <input
              type="text"
              name="nama"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Nama Lengkap..."
              defaultValue={data.nama}
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.nama}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Kategori :</p>
            <select name="kategori" defaultValue={data.kategori}>
              <option value="pt">pt</option>
              <option value="panitia">panitia</option>
              <option value="volunteer">volunteer</option>
              <option value="lainnya">lainnya</option>
            </select>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.kategori}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Jabatan :</p>
            <input
              type="text"
              name="jabatan"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Jabatan..."
              defaultValue={data.jabatan}
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.jabatan}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">No WA/Telp :</p>
            <input
              type="text"
              name="noTelp"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Nomor WA/Telp..."
              defaultValue={data.noTelp}
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.noTelp}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Email :</p>
            <input
              type="text"
              name="email"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Email..."
              defaultValue={data.email}
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.email}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Instagram :</p>
            <input
              type="text"
              name="ig"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Instagram..."
              defaultValue={data.ig}
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.ig}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Link Instagaram :</p>
            <input
              type="text"
              name="igLink"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Link..."
              defaultValue={data.igLink}
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.igLink}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Foto :</p>
            <input
              type="file"
              name="foto"
              className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.foto}</p>
            </div>
          </div>
          <div className="mb-4 pt-4">
            <SubmitButton label="update" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBoardCom;
