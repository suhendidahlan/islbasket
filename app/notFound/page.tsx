import React from "react";
import { auth } from "@/auth";
import Navbar from "@/components/pageComponent/navbar/page";

const pageNotFound = async () => {
  const session = await auth();
  const role: any = session?.user.role;
  return (
    <div className="">
      <Navbar data={session} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="text-center h-screen place-content-center">
        Halaman Tidak ditemukan.
      </div>
    </div>
  );
};

export default pageNotFound;
