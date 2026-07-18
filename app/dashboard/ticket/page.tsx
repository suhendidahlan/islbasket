import React from "react";
import { auth } from "@/auth";
import { getDataUsers } from "@/components/user/data";
import Link from "next/link";

export const dynamic = "force-dynamic";

const Dashboard = async () => {
  const session = await auth();
  const users = await getDataUsers();
  const jml_users: number = users.length;
  return (
    <>
      <div className="text-center p-2 font-bold italic">
        WELCOME Admin Ticket, {session?.user?.name}
      </div>
      <div className="grid grid-cols-3 mx-2">
        <div className="bg-slate-200 p-2 m-2 text-center items-center rounded-md">
          <div className="flex">
            <Link href={`/dashboard/ticket/kategori`}>Set Up Tickets</Link>
          </div>
        </div>
        <div className="bg-slate-200 p-2 m-2 text-center items-center rounded-md">
          <div className="flex">
            <Link href={`/dashboard/ticket/venue`}>Venue</Link>
          </div>
        </div>
        <div className="bg-slate-200 p-2 m-2 text-center items-center rounded-md">
          <div className="flex">
            <Link href={`/dashboard/ticket/ketentuan`}>Ketentuan</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
