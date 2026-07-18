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
        WELCOME Admin Screening, {session?.user?.name}
      </div>
      <div className="grid grid-cols-3 mx-2">
        <div className="bg-slate-200 p-2 m-2 text-center items-center rounded-md">
          <div className="flex">
            <Link
              href={`/dashboard/dokumentasi/pilihKompetisi?jenis=main&search=vendor&cat=regis`}
            >
              Create Vendors
            </Link>
          </div>
        </div>
        <div className="bg-slate-200 p-2 m-2 text-center items-center rounded-md">
          <div className="flex">
            <Link
              href={`/dashboard/dokumentasi/pilihKompetisi?jenis=main&search=vendor&cat=akun`}
            >
              Account
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
