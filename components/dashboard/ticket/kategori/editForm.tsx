"use client";
import { updateData } from "@/components/dashboard/ticket/kategori/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/ticket/kategori/button";
import type { kategoriTiket, venueTiket } from "@prisma/client";

const EditFormKategoriTiket = ({ data }: { data: kategoriTiket }) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null
  );
  return (
    <form action={formAction}>
      <input
        type="text"
        name="idPertandingan"
        className="hidden"
        defaultValue={data.idPertandingan}
      />
      <div className="mb-4 pt-2">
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
        <input
          type="number"
          name="harga"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Harga Cash..."
          defaultValue={data.harga}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.harga}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p>Warna BG :</p>
        <select
          name="warnaBg"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          defaultValue={data.warnaBg}
        >
          <option value="bg-sky-500">Sky</option>
          <option value="bg-blue-500">Biru</option>
          <option value="bg-green-500">Hijau</option>
          <option value="bg-pink-500">Pink</option>
          <option value="bg-red-500">Merah</option>
          <option value="bg-stone-200">Stone</option>
        </select>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Text Color :</p>
        <select name="textColor" defaultValue={data.textColor}>
          <option value="text-black">Black</option>
          <option value="text-white">White</option>
        </select>
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.textColor}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Grid Mobile :</p>
        <select name="grid" defaultValue={data.grid}>
          <option value="grid grid-cols-1">Col 1</option>
          <option value="grid grid-cols-2">Cols 2</option>
          <option value="grid grid-cols-3">Cols 3</option>
          <option value="grid grid-cols-4">Cols 4</option>
          <option value="grid grid-cols-5">Cols 5</option>
          <option value="grid grid-cols-6">Cols 6</option>
          <option value="grid grid-cols-7">Cols 7</option>
          <option value="grid grid-cols-8">Cols 8</option>
          <option value="grid grid-cols-9">Cols 9</option>
          <option value="grid grid-cols-10">Cols 10</option>
        </select>
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.grid}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Grid Laptop :</p>
        <select name="gridLaptop" defaultValue={data.gridLaptop}>
          <option value="laptop:grid grid-cols-1">Col 1</option>
          <option value="laptop:grid grid-cols-2">Cols 2</option>
          <option value="laptop:grid grid-cols-3">Cols 3</option>
          <option value="laptop:grid grid-cols-4">Cols 4</option>
          <option value="laptop:grid grid-cols-5">Cols 5</option>
          <option value="laptop:grid grid-cols-6">Cols 6</option>
          <option value="laptop:grid grid-cols-7">Cols 7</option>
          <option value="laptop:grid grid-cols-8">Cols 8</option>
          <option value="laptop:grid grid-cols-9">Cols 9</option>
          <option value="laptop:grid grid-cols-10">Cols 10</option>
        </select>
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">
            {state?.error?.gridLaptop}
          </p>
        </div>
      </div>
      <div className="mb-4 pt-4">
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditFormKategoriTiket;
