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
        WELCOME Admin Users, {user?.name}
      </div>
      <div className="grid grid-cols-3 mx-4">
        <div className="bg-slate-200 p-2 m-2 text-center items-center rounded-md">
          <div className="flex justify-center">
            <Link href={`/dashboard/user/users`}>
              <RiQuestionnaireFill size={35} />
            </Link>
          </div>
          <div className="text-xs">Users</div>
        </div>
        <div className="bg-slate-200 p-2 m-2 text-center items-center rounded-md">
          <div className="flex justify-center">
            <Link href={`/dashboard/user/admin`}>
              <RiQuestionnaireFill size={35} />
            </Link>
          </div>
          <div className="text-xs">Admin</div>
        </div>
        <div className="bg-slate-200 p-2 m-2 text-center items-center rounded-md">
          <div className="flex justify-center">
            <Link href={`/dashboard/user/pelunas`}>
              <RiQuestionnaireFill size={35} />
            </Link>
          </div>
          <div className="text-xs">Pelunas</div>
        </div>
        <div className="bg-slate-200 p-2 m-2 text-center items-center rounded-md">
          <div className="flex justify-center">
            <Link href={`/dashboard/user/gate`}>
              <RiQuestionnaireFill size={35} />
            </Link>
          </div>
          <div className="text-xs">Ticket Killer</div>
        </div>
        <div className="bg-slate-200 p-2 m-2 text-center items-center rounded-md">
          <div className="flex justify-center">
            <Link href={`/dashboard/user/no-active-user`}>
              <RiQuestionnaireFill size={35} />
            </Link>
          </div>
          <div className="text-xs">No Active Users</div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
