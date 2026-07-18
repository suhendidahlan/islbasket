import React from "react";
import { auth } from "@/auth";
import { RiQuestionnaireFill } from "react-icons/ri";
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
        WELCOME Admin Supportive, {session?.user?.name}
      </div>
      <div className="grid grid-cols-3 mx-4">
        <div className="bg-slate-200 p-2 m-2 text-center items-center rounded-md">
          <div className="flex justify-center">
            <Link href={`/dashboard/supporter/competition`}>
              <RiQuestionnaireFill size={35} />
            </Link>
            <p className="font-bold text-xl">{}</p>
          </div>
          <div className="text-xs">Competition</div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
