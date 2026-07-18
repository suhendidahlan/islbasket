"use client";
import type { pemain } from "@prisma/client";
import React, { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { useFormState } from "react-dom";
import { SubmitButton } from "./button";
import { fillDataPemainUpdate, scanPemainRegisEmail } from "./actions";
import { useRouter } from "next/navigation";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";

interface Props {
  pemain: pemain;
}

const FillDataPemainRegisEmail = ({ pemain }: Props) => {
  const [klik, setKlik] = useState(false);
  const [state, formAction] = useFormState(
    scanPemainRegisEmail.bind(null, pemain.id),
    null,
  );

  const router = useRouter();
  const { debounce } = useDebounce();
  // // if (state?.message === "success") {
  // //   setKlik(false);
  // //   router.refresh();
  // // }
  const offKlik = () => {
    setKlik(false);
  };

  // useEffect(() => {
  //   if (state?.message === "success") {
  //     router.refresh();
  //   }
  // }, [state]);

  return (
    <div className="">
      <div className="text-center py-1">
        <div aria-live="polite" aria-atomic="true">
          {state?.message === "error" && (
            <p className="text-sm text-red-500 mt-2">Email Belum Terdaftar !</p>
          )}
          {state?.message === "success" && (
            <div className="">
              <p className="text-sm text-green-600 mt-2">
                Data Berhasil Tersimpan. Silahkan Klik Refresh.
              </p>
              <button className="bg-slate-200 p-1 rounded-sm mt-2">
                <a href="">Refresh</a>
              </button>
            </div>
          )}

          <p className="text-sm text-red-500 mt-2">{state?.error?.email}</p>
        </div>
      </div>
      <div
        className={
          state?.message === "success"
            ? `hidden`
            : `flex py-2 justify-around items-center mt-4 cursor-pointer`
        }
      >
        <div
          onClick={() => setKlik(!klik)}
          className="flex w-[80%] justify-center bg-slate-500 text-white border border-slate-300 rounded-md px-3 py-1"
        >
          <div className="tracking-wider font-bold">Register Email</div>
        </div>
      </div>
      <div
        className={`${
          klik ? `top-0 ease-out` : `-top-[100%] hidden ease-out`
        } w-full bg-stone-500/80 fixed laptop:w-[100%] h-screen overflow-y-scroll z-50 duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlik(!klik);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="mt-4">
            <p className="font-bold text-xl text-center bg-stone-100 rounded-md p-2">
              FORM {pemain.jabatan === "pemain" ? `PEMAIN` : `OFFICIAL`}
            </p>
            <form action={formAction} className="mx-6">
              <div className="mb-2 pt-2">
                <p className="text-xs font-bold my-2">Email :</p>
                <input
                  type="text"
                  name="email"
                  className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                  placeholder="Masukan Email..."
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">{}</p>
                </div>
              </div>
              <p className="text-sm text-red-500 mt-2">{}</p>
              <div className="mb-2 pt-4" onClick={debounce(offKlik, 2000)}>
                <SubmitButton label="upload" />
              </div>
            </form>
            <div className="text-center my-4 bg-stone-100 mx-2 p-2">
              <p>Pastikan email sudah terdaftar sebagai akun.</p>
            </div>
            <div className="text-center text-xs italic text-slate-500">
              <p>
                Seluruh pemain dan official harus memiliki akun terlebih dahulu
                untuk melanjutkan proses pendaftaran.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FillDataPemainRegisEmail;
