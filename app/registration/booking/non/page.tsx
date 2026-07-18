"use client";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import { useSearchParams } from "next/navigation";
import { nomorTanding } from "@prisma/client";
import { useFormState } from "react-dom";
import { storeDataNon } from "@/components/registration/booking/actions";
import { SubmitButton } from "@/components/registration/booking/button";

const NonUndanganPage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [noTan, setNotan] = useState<nomorTanding[]>([]);
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setNotan(data.noTan);
        });
    };
    fetching(`/api/registration/booking/non?search=${search}`);
  }, [search]);

  const [state, formAction] = useFormState(storeDataNon, null);
  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="mt-8 mb-20">
        <div className="flex items-center justify-center br-slate-100">
          <div className="m-4">
            <h1 className="text-2xl font-bold mb-2 text-center">
              Ajukan Undangan
            </h1>
            <p className="text-center text-xs mx-4 text-slate-500 mb-4">
              Silahkan isi data diri anda. Form ini khusus untuk tim non
              undangan peserta. Calon tim peserta akan berstatus Waiting List.
            </p>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.message}</p>
            </div>
            <form action={formAction} className="mx-6">
              <input
                type="text"
                name="statusUndangan"
                className="hidden"
                defaultValue={"non"}
              />
              <div className="mb-4">
                <p className="text-xs font-bold my-2">Pilih Nomor Tanding :</p>
                <select
                  name="idNomorTanding"
                  className="p-2 rounded-md text-sm bg-stone-100 px-10"
                >
                  {noTan.map((item) => {
                    return (
                      <option value={item.id} key={item.id}>
                        {item.title}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="mb-4 pt-2">
                <p className="text-xs font-bold my-2">Nama Lengkap :</p>
                <input
                  type="text"
                  name="nama"
                  className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                  placeholder="Nama Lengkap..."
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.nama}
                  </p>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <p className="text-xs font-bold my-2">Asal Sekolah :</p>
                <input
                  type="text"
                  name="sekolah"
                  className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                  placeholder="Nama Sekolah..."
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.sekolah}
                  </p>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <p className="text-xs font-bold my-2">Nomor Telp/ Whatsapp :</p>
                <input
                  type="text"
                  name="noTelp"
                  className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                  placeholder="Nomor Telp / Whatsapp..."
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.noTelp}
                  </p>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <p className="text-xs font-bold my-2">Jabatan :</p>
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
              <div className="mb-4 pt-4">
                <SubmitButton label="upload" />
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NonUndanganPage;
