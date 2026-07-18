import React from "react";
import { getDataUserById } from "@/components/user/data";
import EditUserAccount from "@/components/user/edit-user";
import Navbar from "@/components/pageComponent/navbar/page";

const UserDashboard = async ({ params }: { params: { id: string } }) => {
  const user: any = await getDataUserById(params.id);
  const role = user.role;
  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="text-center my-10">
        <div className="text-2xl font-bold my-2">ID Acount</div>
        <EditUserAccount data={user} />
      </div>
    </div>
  );
};

export default UserDashboard;
