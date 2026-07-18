"use client";
import React, { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { GrGooglePlus, GrInstagram } from "react-icons/gr";
import { AiFillTikTok } from "react-icons/ai";
import { FaYoutube } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import { gambar } from "@prisma/client";

const Footer1 = () => {
  const [logo, setLogo] = useState<gambar[]>([]);
  const [navLogoA, setNavLogoA] = useState<gambar>();
  useEffect(() => {
    if (logo.length > 0) {
      setNavLogoA(logo[0]);
    }
  }, [logo]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setLogo(data.logo);
        });
    };
    fetching(`/api/picture/logo?search=footer`);
  }, []);
  return (
    <div className="">
      <div className="bg-slate-200 py-4">
        <div className="text-center my-2 font-bold text-xl">CONTACT US</div>
        <div className="flex justify-around laptop:justify-center items-center my-2 mx-16">
          <div className="m-1 laptop:mx-5">
            <Link href="">
              <GrGooglePlus size={30} />
            </Link>
          </div>
          <div className="m-1 laptop:mx-5">
            <Link href="https://https://www.instagram.com/sbc_futsal/">
              <GrInstagram size={25} />
            </Link>
          </div>
          <div className="m-1 laptop:mx-5">
            <Link href="">
              <AiFillTikTok size={30} />
            </Link>
          </div>
          <div className="m-1 laptop:mx-5">
            <Link href="">
              <FaYoutube size={30} />
            </Link>
          </div>
          <div className="m-1 laptop:mx-5">
            <Link href="">
              <FaWhatsapp size={30} />
            </Link>
          </div>
        </div>
      </div>
      <div className="bg-neutral-800 py-8">
        <div className="text-center text-xs text-slate-100 italic">
          Website App by :
        </div>
        <div className="flex justify-center py-2 mb-10">
          <div className="">
            <Link href="https://www.instagram.com/suhendidahlan_/">
              <Image
                src={navLogoA?.image || "/kosong.png"}
                alt=""
                width={150}
                height={150}
                className="w-auto"
              />
            </Link>
          </div>
        </div>
        <div className="mt-2 text-center text-xs text-slate-100">
          © 2025, SBK Sport Event. All right reserved
        </div>
      </div>
    </div>
  );
};

export default Footer1;
