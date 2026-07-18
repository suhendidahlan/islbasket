"use client";
import { useFormState } from "react-dom";
import { storeData, storeDataNonUser } from "@/components/ticket/id/actions";
import { SubmitButton } from "@/components/ticket/id/button";
import { kategoriTiket, nomorSeat } from "@prisma/client";
import { useState } from "react";
import { rupiah } from "@/components/pageComponent/intl/intl";

interface Props {
  data: kategoriTiket[];
}

const CreateFormNonUser = ({ data }: Props) => {
  const [state, formAction] = useFormState(storeDataNonUser, null);
  //
  const [idKategoriTiket, setIdKategoriTiket] = useState("");
  const [qty, setQty] = useState(1);
  function handleTambahQty() {
    if (qty < 3) {
      setQty(qty + 1);
    }
  }
  function handleKurangQty() {
    if (qty > 1) {
      setQty(qty - 1);
    } else {
      setQty(1);
    }
  }

  return (
    <div className="m-2">
      <div className="p-2">
        <form action={formAction}>
          <input type="text" name="idUser" className="hidden" />
          <div className="text-[12px] italic">Choose Ticket Category :</div>
          <div className="my-2 mx-3">
            {data.map((item: kategoriTiket) => (
              <div className="" key={item.id}>
                <div className="text-sm flex items-center">
                  <input
                    type="radio"
                    name="idKategoriTiket"
                    value={item.id}
                    className="mx-2"
                  />
                  <div className="m-1 w-full flex justify-between">
                    <div className="font-bold">{item.title}</div>
                    <div className="font-bold">{rupiah.format(item.harga)}</div>
                  </div>
                </div>
              </div>
            ))}
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.idKategoriTiket}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-around p-2 border rounded-xl">
            <p className="flex items-center p-3 text-sm">Qty:</p>
            <p
              className="flex items-center font-bold p-3 rounded-lg cursor-pointer"
              onClick={handleKurangQty}
            >
              -
            </p>
            <input
              type="text"
              name="jumlah"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="w-1/4 text-center bg-stone-100 p-2 rounded-md font-bold"
            />
            <p
              className="flex items-center font-bold p-3 rounded-lg cursor-pointer"
              onClick={handleTambahQty}
            >
              +
            </p>
          </div>
          <div className="">
            Nama :
            <input
              type="text"
              name="nama"
              className="w-1/4 text-center bg-stone-100 p-2 rounded-md font-bold"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.nama}</p>
            </div>
          </div>
          <div className="">
            Email :
            <input
              type="text"
              name="email"
              className="w-1/4 text-center bg-stone-100 p-2 rounded-md font-bold"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.email}</p>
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

export default CreateFormNonUser;
