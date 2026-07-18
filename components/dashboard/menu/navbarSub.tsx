"use client";
import Link from "next/link";
import React from "react";
import { useSelectedLayoutSegment } from "next/navigation";
import { RiHomeSmileLine } from "react-icons/ri";
import { HiOutlineCurrencyDollar } from "react-icons/hi2";
import { LuUsers } from "react-icons/lu";
import { PiNewspaperLight } from "react-icons/pi";
import { FaRegLightbulb } from "react-icons/fa";
import { PiUserSwitch } from "react-icons/pi";
import { LuCalendarDays } from "react-icons/lu";
import { MdOutlinePersonRemoveAlt1 } from "react-icons/md";
import { GiVerticalBanner } from "react-icons/gi";
import { IoIosFootball } from "react-icons/io";
import { GiDramaMasks } from "react-icons/gi";
import { BsInfoSquare } from "react-icons/bs";
import { CiCircleList } from "react-icons/ci";
import { TbDualScreen } from "react-icons/tb";
import { LuTicket } from "react-icons/lu";
import { MdOutlineWidgets } from "react-icons/md";
import { MdOutlineQrCodeScanner } from "react-icons/md";
import { FaInfo } from "react-icons/fa";
import { FaClipboardUser } from "react-icons/fa6";
import { TbScan } from "react-icons/tb";
import { GoLaw } from "react-icons/go";
import { MdFormatAlignLeft } from "react-icons/md";
import { ImFilePicture } from "react-icons/im";
import { FaYoutube } from "react-icons/fa";
import { FiShoppingBag } from "react-icons/fi";

interface Props {
  data: {
    id: number;
    idMenu: number;
    title: string;
    href: string;
    activeSegment: string;
    icon: string;
  }[];
}

const NavbarAdminSub = ({ data }: Props) => {
  const activeSegment = useSelectedLayoutSegment();
  return (
    <div className="">
      {data.map((item) => {
        const off = "text-stone-500 mr-2";
        const on = "text-white mr-2";
        const size = 20;
        const role: any = "users";
        return (
          <div className={``} key={item.id}>
            <div
              className={
                activeSegment === item.activeSegment
                  ? "text-primary bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% py-1.5 px-4 rounded-xl my-1 text-[16px] text-white font-bold "
                  : "text-muted-foreground bg-white py-1.5 px-6 rounded-xl my-1 text-[16px]"
              }
            >
              <div className="flex">
                {item.icon === "home" && (
                  <RiHomeSmileLine
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "transactions" && (
                  <HiOutlineCurrencyDollar
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "users" && (
                  <LuUsers
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "artikel" && (
                  <PiNewspaperLight
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "competition" && (
                  <FaRegLightbulb
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "teams" && (
                  <PiUserSwitch
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "hari" && (
                  <LuCalendarDays
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "referee" && (
                  <MdOutlinePersonRemoveAlt1
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "supporter" && (
                  <GiVerticalBanner
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "matches" && (
                  <IoIosFootball
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "dance" && (
                  <GiDramaMasks
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "infoRegis" && (
                  <BsInfoSquare
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "bookingRegis" && (
                  <CiCircleList
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "screening" && (
                  <TbDualScreen
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "setupticket" && (
                  <LuTicket
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "statistics" && (
                  <MdOutlineWidgets
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "scanner" && (
                  <MdOutlineQrCodeScanner
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "about" && (
                  <FaInfo
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "board" && (
                  <FaClipboardUser
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "payment" && (
                  <TbScan
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "regulation" && (
                  <GoLaw
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "formulir" && (
                  <MdFormatAlignLeft
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "picture" && (
                  <ImFilePicture
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "youtube" && (
                  <FaYoutube
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                {item.icon === "produkSmt" && (
                  <FiShoppingBag
                    size={size}
                    className={activeSegment === item.activeSegment ? on : off}
                  />
                )}
                <Link href={item.href}>{item.title}</Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default NavbarAdminSub;
