"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { jabatan, nilaiSup, pemainSup } from "@prisma/client";
import { DeleteButtonPemainSup } from "@/components/dashboard/supporter/team/button";
import { storeDataManySup } from "@/components/dashboard/supporter/team/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/pemain/button";
import { ImageEvent } from "@/components/pageComponent/image/event";

const ListPemainsPage = ({ params }: { params: { id: string } }) => {
  const [team, setTeam] = useState<nilaiSup>();
  const [kategori, setKategori] = useState<jabatan[]>([]);
  const [jabatan, setJabatan] = useState<pemainSup[]>([]);
  const [pemain, setPemain] = useState<pemainSup[]>([]);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setTeam(data.team);
        setJabatan(data.jabatan);
        setKategori(data.kategori);
        setPemain(data.pemain);
      });
  };

  useEffect(() => {
    fetching(`/api/dashboard/supporter/team?search=${params.id}`);
  }, []);

  //
  const [state, formAction] = useFormState(storeDataManySup, null);
  useEffect(() => {
    if (state?.message === "success") {
      fetching(`/api/dashboard/supporter/team?search=${params.id}`);
    }
  }, [state]);

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold">SQUAD LIST</div>
        </div>
        <div className="pb-2 mx-2">
          <div className="m-2">
            <form action={formAction}>
              <input
                type="text"
                name="idTeam"
                className="hidden"
                defaultValue={team?.id}
              />
              <div className="flex items-center text-sm justify-around">
                <div className="p-1">
                  <select
                    name="jabatan"
                    className="p-1 rounded-sm border border-gray-400 w-full"
                  >
                    {kategori.map((kat) => (
                      <option value={kat.title} key={kat.id}>
                        {kat.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="p-1">
                  <input
                    type="number"
                    name="jumlah"
                    className="p-1 bg-stone-100 rounded-md"
                  />
                  <div aria-live="polite" aria-atomic="true">
                    <p className="text-sm text-red-500">
                      {state?.error?.jumlah}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-4 pt-4">
                <SubmitButton label="upload" />
              </div>
            </form>
          </div>
        </div>
        <div className="m-2">
          {jabatan.map((jab) => {
            const squad = pemain.filter((dt) => dt.jabatan === jab.jabatan);
            return (
              <div className="" key={jab.id}>
                <div className="text-center font-bold bg-stone-100 p-2 mb-1">
                  {jab.jabatan}
                </div>
                {squad.map((item: pemainSup, no: any) => (
                  <div
                    className="flex justify-around border-b mx-4 text-sm items-center p-1"
                    key={item.id}
                  >
                    <div className="">{no + 1}</div>
                    {/* <Image
                      src={item.foto}
                      alt=""
                      width={100}
                      height={100}
                      className="rounded-t-md w-[50px] h-full"
                    /> */}
                    <ImageEvent
                      src={item.keyFoto}
                      alt=""
                      width={100}
                      height={100}
                      myClass="rounded-t-md w-[50px] h-full"
                    />
                    <div className="">{item.nama}</div>
                    <div className="flex items-center justify-between">
                      <Link
                        href={`/dashboard/supporter/team/pemain/edit/${item.id}`}
                        className="text-sm bg-gray-50 rounded-bl-md w-full hover:bg-gray-100 text-center mx-1"
                      >
                        Edit
                      </Link>
                      <DeleteButtonPemainSup id={item.id} />
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ListPemainsPage;
