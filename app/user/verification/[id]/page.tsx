import React from "react";
import { notFound, redirect } from "next/navigation";
import { getDataUserById } from "@/components/user/data";
import EditVerif from "@/components/user/edit-form";
import { auth } from "@/auth";
import Navbar from "@/components/pageComponent/navbar/page";

const VerificationPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataUserById(params.id);
  if (!data) redirect("/notFound");
  const session = await auth();
  const user = session?.user;
  const role = user ? user.role : "user";

  return (
    <div>
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="text-center my-32">
        <p className="underline font-bold laptop:text-[20px]">
          Verification Account
        </p>
        {data.isActive == false ? (
          <div className="">
            <p className="text-xs my-4 laptop:text-[16px] laptop:mb-10">
              Silahkan klik verif now untuk memverifikasi akun anda!
            </p>
            <EditVerif data={data} />
          </div>
        ) : (
          <div className="">
            <p className="text-xs my-4 laptop:text-[16px] laptop:mb-10">
              Akun Anda Sudah Aktif. Silahkan Login!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerificationPage;
