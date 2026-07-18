"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/about/board/actions";
import { SubmitButton } from "@/components/dashboard/about/board/button";

const CreateBoard = () => {
  const [state, formAction] = useFormState(storeData, null);
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Create Board Committee
        </h1>
        <form action={formAction}>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Nama Lengkap :</p>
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
            <p className="text-sm p-1">Kategori :</p>
            <select name="kategori">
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
            <SubmitButton label="upload" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateBoard;
