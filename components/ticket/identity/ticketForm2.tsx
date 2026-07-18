"use client";
import { kategoriTiket, ticket } from "@prisma/client";
import React, { useEffect, useState } from "react";
import { useFormState } from "react-dom";
import { updateDataTicketNamaTelp } from "./actions";
import SetSeat from "./setSeat";
import { BiEditAlt } from "react-icons/bi";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { EditNamaTelpBtn } from "./button";
import { rupiah } from "@/components/pageComponent/intl/intl";

const TiketForm2 = ({ data }: { data: ticket }) => {
  const [state, formAction] = useFormState(
    updateDataTicketNamaTelp.bind(null, data.id),
    null,
  );
  const [butEdit, setButEdit] = useState(false);
  const [nama, setNama] = useState(data.nama);
  const [noTelp, setNoTelp] = useState(data.noTelp);
  const [kategoriTiket, setKategoriTiket] = useState<kategoriTiket>();
  const { debounce } = useDebounce();
  const handleSave = () => {
    setButEdit(false);
  };
  const debounceSave = debounce(handleSave, 3000);
  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setKategoriTiket(data.kategoriTiket);
      });
  };
  useEffect(() => {
    fetching(`/api/tickets/kategoriTiket?search=${data.idKategoriTiket}`);
  }, []);
  return (
    <div className="border rounded-md">
      <div className="text-[14px] m-2 flex items-center">
        <div className="w-full">
          <form action={formAction} className="w-full flex items-center">
            <div className="w-[80%]">
              <div className="flex w-full items-center my-1">
                <p className="text-stone-600 w-[23%]">Name</p>
                <p className="text-stone-600 w-[2%]">:</p>
                <div className="w-[75%]">
                  {butEdit ? (
                    <input
                      type="text"
                      name="nama"
                      className="bg-slate-100 p-1 wrap-break-word"
                      defaultValue={nama}
                      onChange={(e: any) => setNama(e.target.value)}
                    />
                  ) : (
                    <div className="p-1 wrap-break-word">{nama}</div>
                  )}
                </div>
              </div>
              <div className="flex w-full items-center my-1">
                <p className="text-stone-600 w-[23%]">No Telp</p>
                <p className="text-stone-600 w-[2%]">:</p>
                <div className="w-[75%]">
                  {butEdit ? (
                    <input
                      type="text"
                      name="noTelp"
                      className="bg-slate-100 p-1 wrap-break-word"
                      defaultValue={noTelp}
                      onChange={(e: any) => setNoTelp(e.target.value)}
                    />
                  ) : (
                    <div className="p-1 wrap-break-word">{noTelp}</div>
                  )}
                </div>
              </div>
            </div>
            {butEdit ? (
              <div
                className="w-[20%] ml-4 flex justify-center"
                onClick={() => debounceSave()}
              >
                <EditNamaTelpBtn />
              </div>
            ) : (
              <div
                className="w-[20%] ml-4 flex justify-center cursor-pointer"
                onClick={() => setButEdit(!butEdit)}
              >
                <BiEditAlt size={20} className="text-stone-500" />
              </div>
            )}
          </form>
          <div className="flex">
            <p className="text-stone-600 w-[30%]">Category</p>
            <p className="text-stone-600 w-[10%]">:</p>
            <p className="w-[60%] font-bold text-stone-700 italic">
              {data.kategoriTiket}
            </p>
          </div>
          <div className="flex">
            <p className="text-stone-600 w-[30%]">No. Seat</p>
            <p className="text-stone-600 w-[10%]">:</p>
            <p className="w-[60%]">{data.noSeat}</p>
          </div>
          <div className="flex">
            <p className="text-stone-600 w-[30%]">Price</p>
            <p className="text-stone-600 w-[10%]">:</p>
            <p className="w-[60%]">{rupiah.format(data.harga)}</p>
          </div>
        </div>
      </div>
      {kategoriTiket?.seatCat === "seat" ? <SetSeat ticket={data} /> : <></>}
    </div>
  );
};

export default TiketForm2;
