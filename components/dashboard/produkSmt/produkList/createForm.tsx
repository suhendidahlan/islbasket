"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/produkSmt/produkList/actions";
import { SubmitButton } from "@/components/dashboard/produkSmt/produkList/button";

const CreateFormProdukSmt = ({ idKategori }: { idKategori: string }) => {
  const [state, formAction] = useFormState(storeData, null);
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">Create Produk SMT</h1>
        <form action={formAction}>
          <input
            type="text"
            name="idKategoriSmt"
            className="hidden"
            defaultValue={idKategori}
          />
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Jenis :</p>
            <select
              name="jenis"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              <option value="pakaian">Pakaian</option>
              <option value="sepatu">Sepatu</option>
              <option value="equipment">Equipment</option>
              <option value="accessories">Aksesoris</option>
              <option value="f&b">F&B</option>
              <option value="lainnya">Lainnya</option>
            </select>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Title :</p>
            <input
              type="text"
              name="title"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Title..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.title}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Deskripsi :</p>
            <input
              type="text"
              name="deskripsi"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Deskripsi..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.deskripsi}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Harga :</p>
            <input
              type="number"
              name="harga"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Harga..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.harga}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Link 1 :</p>
            <input
              type="text"
              name="link1"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Link 1..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.link1}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Link 2 :</p>
            <input
              type="text"
              name="link2"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Link 2..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.link2}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Image 1 :</p>
            <input
              type="file"
              name="image1"
              className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.image1}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Image 2 :</p>
            <input
              type="file"
              name="image2"
              className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.image2}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Image 3 :</p>
            <input
              type="file"
              name="image3"
              className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.image3}
              </p>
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

export default CreateFormProdukSmt;
