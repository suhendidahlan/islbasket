import Link from "next/link";
import React from "react";
import { FilterMenu, MenuUtama } from "./data";
import NavbarAdminSub from "./navbarSub";

const NavbarAdmin = () => {
  return (
    <div className="mx-8">
      {MenuUtama.map(async (item) => {
        const subMenu: any = await FilterMenu(item.id);
        return (
          <div className="m-1 w-full mb-5" key={item.id}>
            <div className="font-bold text-[16px]">{item.title}</div>
            <NavbarAdminSub data={subMenu} />
          </div>
        );
      })}
    </div>
  );
};

export default NavbarAdmin;
