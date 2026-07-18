"use client";
import { updateData } from "@/components/dashboard/produkSmt/produkList/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/produkSmt/produkList/button";
import type { produkSmt } from "@prisma/client";

const EditForm = ({ data }: { data: produkSmt }) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null
  );
  return (
    <form action={formAction}>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Jenis :</p>
        <select
          name="jenis"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.jenis}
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
          defaultValue={data.title}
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
          defaultValue={data.deskripsi}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.deskripsi}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Harga :</p>
        <input
          type="number"
          name="harga"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Harga..."
          defaultValue={data.harga}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.harga}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Harga Disc :</p>
        <input
          type="number"
          name="hargaDisc"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Harga Disc..."
          defaultValue={data.hargaDisc}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.hargaDisc}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Link 1 :</p>
        <input
          type="text"
          name="link1"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Link 1..."
          defaultValue={data.link1}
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
          defaultValue={data.link2}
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
          <p className="text-sm text-red-500 mt-2">{state?.error?.image1}</p>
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
          <p className="text-sm text-red-500 mt-2">{state?.error?.image2}</p>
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
          <p className="text-sm text-red-500 mt-2">{state?.error?.image3}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Status :</p>
        <select
          name="status"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.status}
        >
          <option value="sale">On Sale</option>
          <option value="sold">Sold Out</option>
        </select>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Label Disc :</p>
        <select
          name="discLabel"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.discLabel}
        >
          <option value="on">Tampil</option>
          <option value="off">Tidak Ditampilkan</option>
        </select>
      </div>
      <div className="mb-4 pt-4">
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditForm;
