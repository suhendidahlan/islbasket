"use client";
import React, { useEffect, useState } from "react";
import { RiQuestionnaireFill } from "react-icons/ri";
import Link from "next/link";
import { User } from "@prisma/client";
import { useRouter } from "next/navigation";

const Dashboard = () => {
  const params = useRouter();
  const [user, setUser] = useState<User>();
  const [akses, setAkses] = useState<boolean>(true);

  if (akses == false) {
    params.push("/notFound");
  }

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setUser(data.user);
        setAkses(data.akses);
      });
  };

  useEffect(() => {
    fetching(`/api/dashboard/transaksi?search=home`);
  }, []);
  return (
    <>
      <div className="text-center p-2 font-bold italic">
        WELCOME Admin Transaksi, {user?.name}
      </div>
      <div className="grid grid-cols-3 mx-4">
        <div className="bg-slate-200 p-2 m-2 text-center items-center rounded-md">
          <div className="flex justify-center">
            <Link href={`/dashboard/transaksi/ticket`}>
              <RiQuestionnaireFill size={35} />
            </Link>
          </div>
          <div className="text-xs">Tickets</div>
        </div>
        <div className="bg-slate-200 p-2 m-2 text-center items-center rounded-md">
          <div className="flex justify-center">
            <Link href={`/dashboard/transaksi/registrasi`}>
              <RiQuestionnaireFill size={35} />
            </Link>
          </div>
          <div className="text-xs">Registrasi</div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
