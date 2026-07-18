import React from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import { FaRegUserCircle } from "react-icons/fa";
import Link from "next/link";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { getDataUserById } from "@/components/user/data";
import Navbar from "@/components/pageComponent/navbar/page";

const BePlayerPage = async () => {
  const session = await auth();
  const id: any = session?.user.id;
  const user = await getDataUserById(id);
  if (!user) return redirect("/notFound");
  const role = session ? session.user.role : "user";

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="text-center mt-4 mb-10">
        <div className="flex justify-center items-center">
          <div className="text-2xl font-bold my-2 mx-1">
            BE PLAYER / OFFICIAL
          </div>
        </div>
      </div>
    </div>
  );
};

export default BePlayerPage;
