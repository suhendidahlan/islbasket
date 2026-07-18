"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/ticket/kategori/actions";
import { SubmitButton } from "@/components/dashboard/ticket/kategori/button";
import { pertandingan, venueTiket } from "@prisma/client";

interface Props {
  data: pertandingan;
  venueTiket: venueTiket[];
}

const CreateForm = ({ data, venueTiket }: Props) => {
  const [state, formAction] = useFormState(storeData, null);
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">Upload Logo</h1>
        <form action={formAction}>
          <input
            type="text"
            name="idPertandingan"
            className="hidden"
            value={data.id}
          />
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
            <p>Warna BG :</p>
            <select
              name="warnaBg"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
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
            <select name="textColor">
              <option value="text-black">Black</option>
              <option value="text-white">White</option>
            </select>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.textColor}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Grid Mobile :</p>
            <select name="grid">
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
            <select name="gridLaptop">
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
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Grid Mobile :</p>
            <select name="overflow">
              <option value="overflow-none">None</option>
              <option value="overflow-scroll">Scroll</option>
            </select>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.overflow}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p>Venue Tiket</p>
            <select
              name="idVenueTiket"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              {venueTiket.map((item: venueTiket) => (
                <option value={item.id} key={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4 pt-2">
            <p>Seat Status :</p>
            <select
              name="seatCat"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              <option value="seat">Seat</option>
              <option value="non">Non Seat</option>
            </select>
          </div>
          <div className="mb-4 pt-2">
            <p>Pajak PPN :</p>
            <select
              name="isPajak"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
          <div className="mb-4 pt-4">
            <SubmitButton label="upload" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateForm;
