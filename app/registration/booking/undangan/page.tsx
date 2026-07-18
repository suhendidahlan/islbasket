"use client";
import CreateForm from "@/components/registration/booking/createForm";
import { getDataTimByIdNomorTandingUndangan } from "@/components/registration/booking/data";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import { auth } from "@/auth";
import { getDataNoTandingById } from "@/components/dashboard/competition/nomorTanding/data";
import { useSearchParams } from "next/navigation";
import { bookingRegis, team } from "@prisma/client";
import { storeData } from "@/components/registration/booking/actions";
import { SubmitButton } from "@/components/registration/booking/button";
import { useFormState } from "react-dom";

const UndanganPage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [team, setTeam] = useState<team>();
  const [regis, setRegis] = useState<bookingRegis[]>([]);
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setTeam(data.team);
          setRegis(data.regis);
        });
    };
    fetching(`/api/registration/booking?search=${search}`);
  }, [search]);

  const [state, formAction] = useFormState(storeData, null);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="mt-8 mb-20">
        <div className="laptop:w-1/2 flex justify-between items-center text-xs laptop:text-[15px] laptop:mx-10 mx-8 mb-4 py-2">
          <div className="">
            <p className="text-slate-500 mb-1">Category :</p>
            <p className="font-bold">{team?.nomorTanding}</p>
          </div>
          <div className="">
            <p className="text-slate-500 mb-1">Team :</p>
            <p className="font-bold">{team?.namaSekolah}</p>
          </div>
        </div>
        <div className="flex items-center justify-center br-slate-100">
          <div className="m-4">
            <h1 className="text-2xl font-bold mb-2 text-center">
              Form Registration
            </h1>
            <p className="text-center text-xs mx-4 text-slate-500 mb-4">
              Silahkan isi data diri anda. Form ini khusus untuk tim undangan
              peserta. Bagi tim yang belum terundang, silahkan klik link di
              bawah untuk masuk ke form berikutnya.
            </p>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.message}</p>
            </div>
            <form action={formAction} className="mx-6">
              <input
                type="text"
                name="status"
                className="hidden"
                defaultValue="undangan"
              />
              <input
                type="text"
                name="idTeam"
                className="hidden"
                defaultValue={team?.id}
              />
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

export default UndanganPage;
