"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { jabatan, pemain, team } from "@prisma/client";
import CreateFormMany from "@/components/dashboard/pemain/createFormMany";
import { storeDataMany } from "@/components/dashboard/pemain/actions";
import {
  DeleteButtonPemain,
  SubmitButton,
} from "@/components/dashboard/pemain/button";
import { useFormState } from "react-dom";
import { ImageEvent } from "@/components/pageComponent/image/event";

const ListPemainsPage = ({ params }: { params: { id: string } }) => {
  //
  const [team, setTeam] = useState<team>();
  const [pemain, setPemain] = useState<pemain[]>([]);
  const [posisi, setPosisi] = useState<pemain[]>([]);
  const [jabOff, setJabOff] = useState<jabatan[]>([]);

  const [state, formAction] = useFormState(storeDataMany, null);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setTeam(data.team);
          setPosisi(data.jabatan);
          setPemain(data.pemain);
          setJabOff(data.posOfficial);
        });
    };
    fetching(`/api/dashboard/team?idTeam=${params.id}`);
  }, []);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setTeam(data.team);
          setPosisi(data.jabatan);
          setPemain(data.pemain);
          setJabOff(data.posOfficial);
        });
    };
    if (state?.message === "success") {
      fetching(`/api/dashboard/team?idTeam=${params.id}`);
    }
  }, [state]);
  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold">SQUAD LIST</div>
        </div>
        <div className="m-2">
          <form action={formAction}>
            <input
              type="text"
              name="idKompetisi"
              className="hidden"
              defaultValue={team?.idKompetisi}
            />
            <input
              type="text"
              name="idRegional"
              className="hidden"
              defaultValue={team?.idRegional}
            />
            <input
              type="text"
              name="idNomorTanding"
              className="hidden"
              defaultValue={team?.idNomorTanding}
            />
            <input
              type="text"
              name="idTeam"
              className="hidden"
              defaultValue={team?.id}
            />
            <input
              type="text"
              name="timSekolah"
              className="hidden"
              defaultValue={team?.namaSekolah}
            />
            <input
              type="text"
              name="noTanding"
              className="hidden"
              defaultValue={team?.nomorTanding}
            />
            <div className="flex items-center text-sm justify-around">
              <div className="p-1">
                <select
                  name="posisi"
                  className="p-1 rounded-sm border border-gray-400 w-full"
                >
                  <option value="pemain">Pemain</option>
                  {jabOff.map((jab) => (
                    <option value={jab.title} key={jab.id}>
                      {jab.title.toUpperCase()}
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
                  <p className="text-sm text-red-500">{state?.error?.jumlah}</p>
                </div>
              </div>
            </div>

            <div className="mb-4 pt-4">
              <SubmitButton label="upload" />
            </div>
          </form>
        </div>
        <div className="m-2">
          {posisi.map((pos) => {
            const list = pemain.filter((pl) => pl.posisi === pos.posisi);
            return (
              <div className="" key={pos.id}>
                <div className="text-center font-bold bg-stone-100 p-2 mb-1">
                  {pos.posisi.toUpperCase()}
                </div>
                {list.map((item: pemain, no: any) => (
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
                      <DeleteButtonPemain id={item.id} />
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
