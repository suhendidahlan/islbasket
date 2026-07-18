"use client";
import { useFormState } from "react-dom";
import { useEffect, useState } from "react";
import { storeDataTokenDisc } from "@/components/dashboard/tokenDisc/actions";
import { pertandingan } from "@prisma/client";
import { SubmitButton } from "@/components/dashboard/about/button";

const CreateRegulasi = () => {
  const [state, formAction] = useFormState(storeDataTokenDisc, null);
  const [pertandingan, setPertandingan] = useState<pertandingan[]>([]);
  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setPertandingan(data.products);
      });
  };
  useEffect(() => {
    fetching(`/api/dashboard/tokenDisc/listProduk`);
  }, []);

  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Create Token Disc
        </h1>
        <form action={formAction}>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Category :</p>
            <select name="kategori" id="">
              <option value="percent">Percent</option>
              <option value="harga">Harga</option>
            </select>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.kategori}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Jumlah :</p>
            <input
              type="number"
              name="jumlah"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Jumlah..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.jumlah}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Qty Items :</p>
            <input
              type="number"
              name="items"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Qty Items..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.items}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">For What Product :</p>
            <select name="forProduct" id="">
              <option value="all">ALL Products</option>
            </select>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.kategori}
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

export default CreateRegulasi;
