"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { gambar, User } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";

const ScannerLunas = () => {
  const params = useRouter();
  const [user, setUser] = useState<User>();
  const [akses, setAkses] = useState<boolean>(true);
  const [logo, setLogo] = useState<gambar>();

  if (akses == false) {
    params.push("/notFound");
  }

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setUser(data.user);
          setAkses(data.akses);
          setLogo(data.logo);
        });
    };
    fetching(`/api/pelunas`);
  }, []);

  return (
    <div className="p-6">
      <div className="flex">
        <div className="w-[80%]">
          <Image
            src={logo?.image || "/kosong.png"}
            alt=""
            width={150}
            height={150}
            className="w-[150px]"
          />
        </div>
        {user?.role === "admin" ? (
          <div className="w-[20%]">
            <div className="bg-slate-800 text-white text-sm p-1 rounded-md text-center">
              <Link href="/" className="">
                Log out
              </Link>
            </div>
          </div>
        ) : (
          <></>
        )}
      </div>
      <div className="">
        <div className="my-10 text-center text-2xl border-b p-2">
          SCANNER LUNAS
        </div>
        <div className="grid grid-cols-2 gap-2 my-10">
          <div className="bg-stone-100 p-4 rounded-md text-center">
            <Link href={`/pelunas/ticket`}>Ticketing</Link>
          </div>
          {user?.role === "admin" ? (
            <div className="bg-stone-100 p-4 rounded-md text-center">
              <Link href={`/pelunas/registration`}>Registration</Link>
            </div>
          ) : (
            <></>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScannerLunas;
