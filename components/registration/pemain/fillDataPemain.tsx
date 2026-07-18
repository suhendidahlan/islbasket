"use client";
import type { pemain } from "@prisma/client";
import React, { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { useFormState, useFormStatus } from "react-dom";
import { SubmitButton } from "./button";
import { fillDataPemainUpdate, resetPemain } from "./actions";

interface Props {
  pemain: pemain;
  metode: string;
}

const ResetBtn = () => {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Reseting..." : "Reset"}
    </button>
  );
};

const FillDataPemain = ({ pemain, metode }: Props) => {
  const [klik, setKlik] = useState(false);
  const [state, formAction] = useFormState(
    fillDataPemainUpdate.bind(null, pemain.id),
    null,
  );
  const [punggung, setPunggung] = useState<string>(pemain.noPunggung || "");

  //reset pemain
  const [stateReset, formActionReset] = useFormState(
    resetPemain.bind(null, pemain.id),
    null,
  );

  useEffect(() => {
    if (pemain.jabatan === "official") {
      setPunggung("official");
    }
  }, []);

  return (
    <div className="">
      <div aria-live="polite" aria-atomic="true">
        {stateReset?.message === "success" && (
          <div className="text-center">
            <p className="text-sm text-red-500 mt-2">
              Data Berhasil Terhapus. Silahkan Klik Refresh.
            </p>
            <button className="bg-slate-200 p-1 rounded-sm mt-2">
              <a href="">Refresh</a>
            </button>
          </div>
        )}
      </div>
      <div
        className={
          stateReset?.message === "success"
            ? `hidden`
            : `flex py-2 justify-around items-center mt-4 cursor-pointer`
        }
      >
        <div
          onClick={() => setKlik(!klik)}
          className="bg-slate-700 text-white rounded-md px-10 py-1"
        >
          Isi Data
        </div>
        <div className={stateReset?.message === "success" ? `hidden` : ``}>
          <form
            action={formActionReset}
            className="bg-stone-100 text-red-500 rounded-md px-10 py-1"
          >
            <ResetBtn />
          </form>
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
            <div className="">
              <div aria-live="polite" aria-atomic="true">
                {state?.message === "success" && (
                  <div className="text-center">
                    <br />
                    <br />
                    <br />
                    <p className="text-sm text-green-600 mt-2">
                      Data Berhasil Tersimpan. Silahkan Klik Refresh.
                    </p>
                    <br />
                    <button className="bg-slate-200 p-1 rounded-sm mt-2">
                      <a href="">Refresh</a>
                    </button>
                    <br />
                    <br />
                    <br />
                  </div>
                )}
              </div>
            </div>
            <div className={state?.message === "success" ? `hidden` : ``}>
              <form action={formAction} className="mx-6">
                <input
                  type="text"
                  name="metode"
                  className="hidden"
                  defaultValue={metode}
                />
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">Nama Lengkap :</p>
                  <input
                    type="text"
                    name="nama"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Nama Lengkap..."
                    defaultValue={pemain.nama || ""}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.nama}
                    </p>
                  </div>
                </div>
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">Tempat Lahir :</p>
                  <input
                    type="text"
                    name="tempatLahir"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Tempat Lahir..."
                    defaultValue={pemain.tempatLahir || ""}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.tempatLahir}
                    </p>
                  </div>
                </div>
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">Tanggal Lahir :</p>
                  <input
                    type="date"
                    name="tanggalLahir"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Nama Lengkap..."
                    defaultValue={pemain.tanggalLahir || ""}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.tanggalLahir}
                    </p>
                  </div>
                </div>
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">
                    Nomor Telp/ Whatsapp :
                  </p>
                  <input
                    type="number"
                    name="noTelp"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Nomor Telp / Whatsapp..."
                    defaultValue={pemain.noTelp || ""}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.noTelp}
                    </p>
                  </div>
                </div>
                <div className="mb-2 pt-2">
                  <p className="text-xs font-bold my-2">Alamat Rumah :</p>
                  <input
                    type="text"
                    name="alamat"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Alamat..."
                    defaultValue={pemain.alamat || ""}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.alamat}
                    </p>
                  </div>
                </div>
                <div
                  className={
                    pemain.jabatan !== "pemain" ? `hidden` : `mb-4 pt-2`
                  }
                >
                  <p className="text-xs font-bold my-2">No. Punggung :</p>
                  <input
                    type="text"
                    name="noPunggung"
                    className="hidden"
                    placeholder="Nomor Punggung..."
                    value={punggung}
                  />
                  <input
                    type="number"
                    className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                    placeholder="Nomor Punggung..."
                    value={punggung}
                    onChange={(e) => setPunggung(e.target.value)}
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.noPunggung}
                    </p>
                  </div>
                </div>
                <div
                  className={
                    pemain.jabatan !== "pemain" ? `hidden` : `mb-4 pt-2`
                  }
                >
                  <p className="text-xs font-bold my-2">Posisi Main :</p>
                  <select
                    name="posMain"
                    defaultValue={pemain.posMain || "no data"}
                    className="py-2 px-6 bg-stone-100"
                  >
                    <option value="no data">Pilih Posisi</option>
                    <option value="Goal Keeper">Goal Keeper</option>
                    <option value="Anchor">Anchor</option>
                    <option value="Flank">Flank</option>
                    <option value="Pivot">Pivot</option>
                  </select>
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.posMain}
                    </p>
                  </div>
                </div>
                <div className="mb-4 pt-2">
                  <p className="text-xs font-bold my-2">
                    Foto {pemain.jabatan === "pemain" ? `Pemain` : `Official`} :
                  </p>
                  <input
                    type="file"
                    name="foto"
                    className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.foto}
                    </p>
                  </div>
                </div>
                <div
                  className={
                    pemain.jabatan !== "pemain" ? `hidden` : `mb-4 pt-2`
                  }
                >
                  <p className="text-xs font-bold my-2">Kartu Pelajar :</p>
                  <input
                    type="file"
                    name="kartuPelajar"
                    className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.kartuPelajar}
                    </p>
                  </div>
                </div>
                <div
                  className={
                    pemain.jabatan !== "pemain" ? `hidden` : `mb-4 pt-2`
                  }
                >
                  <p className="text-xs font-bold my-2">Surat Statement :</p>
                  <input
                    type="file"
                    name="statement"
                    className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500 mt-2">
                      {state?.error?.statement}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-red-500 mt-2">{state?.message}</p>
                <div className="mb-2 pt-4">
                  <SubmitButton label="upload" />
                </div>
              </form>
              <div className="text-center my-4 bg-stone-100 mx-2 p-2">
                <p>Pastikan data diri yang anda masukkan benar dan sesuai.</p>
              </div>
              <div className="text-center text-xs italic text-slate-500">
                <p>
                  Jika sudah melakukan registrasi awal, tunggu informasi
                  berikutnya dari panitia penyelenggara.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FillDataPemain;
